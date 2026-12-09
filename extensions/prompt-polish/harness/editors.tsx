import { useEffect, useRef, useState } from "react";
import { EditorState } from "prosemirror-state";
import { EditorView } from "prosemirror-view";
import { schema } from "prosemirror-schema-basic";
import { history } from "prosemirror-history";
import { keymap } from "prosemirror-keymap";
import { baseKeymap } from "prosemirror-commands";
import Quill from "quill";
import "quill/dist/quill.core.css";
import { $getRoot, createEditor } from "lexical";
import { HeadingNode, QuoteNode, registerRichText } from "@lexical/rich-text";

/** What each editor holds in its own model, so the checks don't trust the DOM alone. */
export type EditorProbe = {
  name: string;
  site: string;
  element: () => HTMLElement;
  model: () => string;
  sendEnabled: () => boolean;
};

export const probes: EditorProbe[] = [];

function Panel(props: { title: string; children: React.ReactNode; model: string; canSend: boolean }) {
  return (
    <section className="panel">
      <h2>{props.title}</h2>
      <div className="composer">
        {props.children}
        <button className="send" disabled={!props.canSend}>
          Send
        </button>
      </div>
      <pre className="model">{JSON.stringify(props.model)}</pre>
    </section>
  );
}

/** DeepSeek: React state is the source of truth; the textarea only mirrors it. */
export function ReactTextarea() {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);
  const latest = useRef(value);
  latest.current = value;
  useEffect(() => {
    probes.push({
      name: "React textarea",
      site: "DeepSeek",
      element: () => ref.current!,
      model: () => latest.current,
      sendEnabled: () => latest.current.trim() !== "",
    });
  }, []);
  return (
    <Panel title="React textarea · DeepSeek" model={value} canSend={value.trim() !== ""}>
      <textarea
        id="chat-input"
        ref={ref}
        className="editor"
        placeholder="Message DeepSeek"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </Panel>
  );
}

/** ChatGPT and Claude: ProseMirror. The send button follows the editor state, as on the sites. */
export function ProseMirrorEditor() {
  const host = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  useEffect(() => {
    const docText = (state: EditorState) => state.doc.textBetween(0, state.doc.content.size, "\n", "\n");
    const view = new EditorView(host.current!, {
      state: EditorState.create({ schema, plugins: [history(), keymap(baseKeymap)] }),
      attributes: { id: "prompt-textarea", class: "editor ProseMirror" },
      dispatchTransaction(tr) {
        const next = view.state.apply(tr);
        view.updateState(next);
        setText(docText(next));
      },
    });
    probes.push({
      name: "ProseMirror",
      site: "ChatGPT, Claude",
      element: () => view.dom as HTMLElement,
      model: () => docText(view.state),
      sendEnabled: () => docText(view.state).trim() !== "",
    });
    return () => view.destroy();
  }, []);
  return (
    <Panel title="ProseMirror · ChatGPT, Claude" model={text} canSend={text.trim() !== ""}>
      <div ref={host} style={{ flex: 1 }} />
    </Panel>
  );
}

/** Gemini: Quill. */
export function QuillEditor() {
  const host = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  useEffect(() => {
    const quill = new Quill(host.current!, { formats: [], placeholder: "Ask Gemini" });
    const modelText = () => quill.getText().replace(/\n$/, "");
    quill.on("text-change", () => setText(modelText()));
    probes.push({
      name: "Quill",
      site: "Gemini",
      element: () => host.current!.querySelector<HTMLElement>(".ql-editor")!,
      model: modelText,
      sendEnabled: () => modelText().trim() !== "",
    });
  }, []);
  return (
    <Panel title="Quill · Gemini" model={text} canSend={text.trim() !== ""}>
      <div ref={host} className="editor" />
    </Panel>
  );
}

/** Perplexity: Lexical rich text. */
export function LexicalEditor() {
  const host = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  useEffect(() => {
    const editor = createEditor({ namespace: "harness", nodes: [HeadingNode, QuoteNode], onError: (e) => console.error(e) });
    editor.setRootElement(host.current!);
    const stop = registerRichText(editor);
    // One line per paragraph (Lexical's own getTextContent puts a blank line between paragraphs).
    const modelText = () =>
      editor.getEditorState().read(() =>
        $getRoot()
          .getChildren()
          .map((n) => n.getTextContent())
          .join("\n"),
      );
    const unlisten = editor.registerUpdateListener(() => setText(modelText()));
    probes.push({
      name: "Lexical",
      site: "Perplexity",
      element: () => host.current!,
      model: modelText,
      sendEnabled: () => modelText().trim() !== "",
    });
    return () => {
      stop();
      unlisten();
    };
  }, []);
  return (
    <Panel title="Lexical · Perplexity" model={text} canSend={text.trim() !== ""}>
      <div ref={host} id="ask-input" className="editor" contentEditable data-lexical-editor="true" />
    </Panel>
  );
}
