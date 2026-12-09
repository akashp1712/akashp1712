"use client";

import { useState } from "react";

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
      <button type="button" onClick={copy} aria-label={"Copy install command: " + command}>
        {status === "copied" ? "Copied" : "Copy"}
      </button>
      <span role="status" className={status === "failed" ? "publication-copy-error" : "sr-only"}>
        {status === "copied" ? "Install command copied." : status === "failed" ? "Select the command to copy it manually." : ""}
      </span>
    </div>
  );
}
