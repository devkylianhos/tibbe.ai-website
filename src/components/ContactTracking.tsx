"use client";

import { useEffect } from "react";
import { trackContactEvent } from "@/lib/analytics";

export function ContactTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      if (url.protocol === "mailto:") {
        trackContactEvent("contact_email_open");
      } else if (url.protocol === "tel:") {
        trackContactEvent("contact_phone_click");
      } else if (url.origin === window.location.origin && url.hash === "#contact") {
        trackContactEvent("contact_click");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
