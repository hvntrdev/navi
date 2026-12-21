"use client";
import { useState, useSyncExternalStore } from "react";
import { Copy, Check } from "lucide-react";
const subscribe = () => () => {};
function getOrigin() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_APP_URL || location.origin);
    return url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
}
export default function Snippet({ id = "YOUR_BUSINESS_ID" }: { id?: string }) {
  const origin = useSyncExternalStore(subscribe, getOrigin, () => "");
  const [copied, set] = useState("");
  const code =
    '<script defer src="' +
    (origin || "https://YOUR-NAVI-HOST") +
    '/navi-widget.js"\n  data-business-id="' +
    id +
    '"></script>';
  return (
    <div className="snippet">
      <div>
        <b>Website embed</b>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              set("Copied");
            } catch {
              set("Select the code to copy");
            }
            setTimeout(() => set(""), 3000);
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied || "Copy code"}
        </button>
      </div>
      <pre>{code}</pre>
      <small>
        {!origin && "Use your HTTPS Navi host. "}
        {id === "YOUR_BUSINESS_ID"
          ? "Replace YOUR_BUSINESS_ID with the UUID from Installation."
          : "Add this before the closing body tag on your approved site."}
      </small>
    </div>
  );
}
