import { createRoot } from "react-dom/client";
import { extensionStore } from "../../lib/popup-store";
import { App } from "./App";
import "./style.css";

createRoot(document.getElementById("root")!).render(<App store={extensionStore} />);
