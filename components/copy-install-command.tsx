"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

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
        {status === "copied" ? <FiCheck key="check" aria-hidden /> : <FiCopy key="copy" aria-hidden />}
        {status === "copied" ? "Copied" : "Copy"}
      </button>
      <span role="status" className={status === "failed" ? "publication-copy-error" : "sr-only"}>
        {status === "copied" ? "Install command copied." : status === "failed" ? "Select the command to copy it manually." : ""}
      </span>
    </div>
  );
}
