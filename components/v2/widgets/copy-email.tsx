"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

const CopyEmail = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.assign(`mailto:${email}`);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="btn"
      aria-label={copied ? "Email address copied" : "Copy email address"}
    >
      <span>{copied ? "Copied" : "Copy"}</span>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
};

export default CopyEmail;
