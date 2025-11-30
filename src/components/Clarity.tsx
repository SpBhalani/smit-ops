import { useEffect } from "react";

declare global {
  interface Window {
    clarity: (
      action: string,
      ...args: any[]
    ) => void;
  }
}

const CLARITY_PROJECT_ID = "ue5qkwmklb";

export const Clarity = () => {
  useEffect(() => {
    // Initialize Microsoft Clarity
    if (typeof window !== "undefined" && !window.clarity) {
      (function (c: any, l: Document, a: string, r: string, i: string, t: HTMLScriptElement | null, y: HTMLScriptElement | null) {
        c[a] =
          c[a] ||
          function () {
            (c[a].q = c[a].q || []).push(arguments);
          };
        t = l.createElement(r) as HTMLScriptElement;
        t.async = true;
        t.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0] as HTMLScriptElement;
        if (y && y.parentNode) {
          y.parentNode.insertBefore(t, y);
        }
      })(window, document, "clarity", "script", CLARITY_PROJECT_ID, null, null);
    }
  }, []);

  return null;
};

