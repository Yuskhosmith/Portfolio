"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

const CopyAddress = ({ email }: { email: string }) => {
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
    <button type="button" onClick={copy} className="d-btn" data-magnetic aria-label="Copy email address">
      {copied ? "Copied" : "Copy"}
      {copied ? <CheckIcon className="d-ic" /> : <CopyIcon className="d-ic" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
};

export default CopyAddress;
