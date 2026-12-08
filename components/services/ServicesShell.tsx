"use client";

import { useState, type ReactNode } from "react";
import ContactForm from "./ContactForm";
import EngagementModels from "./EngagementModels";

/**
 * Shares the selected track between the engagement models and the contact form.
 * Sections passed as children render between the two, so the form closes the page.
 */
export default function ServicesShell({ children }: { children?: ReactNode }) {
  const [intent, setIntent] = useState("");

  return (
    <>
      <EngagementModels onTrackSelect={(v) => setIntent(v)} />
      {children}
      <ContactForm initialIntent={intent} />
    </>
  );
}
