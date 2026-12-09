"use client";

import { useState } from "react";
import InteractiveIcon from "./interactive-icon";

export default function CopyInstallCommand({ command }: { command: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <div className="publication-command">
      <code>{command}</code>
      <button type="button" className="studio-copy-button" data-copied={status === "copied"} onClick={copy} aria-label={"Copy install command: " + command}>
        {status === "copied" ? <InteractiveIcon key="check" name="check" size={16} play /> : <InteractiveIcon key="copy" name="copy" size={16} />}
        {status === "copied" ? "Copied" : "Copy"}
      </button>
      <span role="status" className={status === "failed" ? "publication-copy-error" : "sr-only"}>
        {status === "copied" ? "Install command copied." : status === "failed" ? "Select the command to copy it manually." : ""}
      </span>
    </div>
  );
}
