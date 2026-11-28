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
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn">
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span>{copied ? "Copied!" : email}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
};

export default CopyEmail;
