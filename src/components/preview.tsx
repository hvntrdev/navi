"use client";
import { useEffect, useRef } from "react";
export type Theme = {
  name: string;
  theme_color: string;
  greeting_message: string;
  launcher_shape: string;
  proactive: boolean;
  dwell_seconds: number;
};
export function Preview({ theme, id }: { theme: Theme; id?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = box.current!;
    const js = document.createElement("script");
    js.src = "/navi-widget.js";
    js.dataset.preview = "inline";
    js.dataset.businessId = id || "";
    root.append(js);
    return () => root.replaceChildren();
  }, [id]);
  return (
    <div className="preview" data-theme={JSON.stringify(theme)} ref={box} />
  );
}
