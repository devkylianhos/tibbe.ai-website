"use client";

import { useEffect } from "react";
import { trackContactEvent, type ContactSource } from "@/lib/analytics";

export function ContactTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      const section = link.closest("section")?.id;
      const source: ContactSource = link.closest("header") ? "header"
        : link.closest("footer") ? "footer"
        : section === "top" ? "hero"
        : section === "oprichter" || section === "aanpak" ? "founder"
        : section === "contact" ? "contact" : "content";
      if (url.protocol === "mailto:") {
        trackContactEvent("contact_email_open", source);
      } else if (url.protocol === "tel:") {
        trackContactEvent("contact_phone_click", source);
      } else if (url.protocol === "https:" && (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com")) {
        trackContactEvent("contact_whatsapp_click", source);
      } else if (url.origin === window.location.origin && (url.hash === "#contact" || url.pathname === "/kennismaken" || url.pathname === "/en/book-a-call")) {
        trackContactEvent("contact_click", source);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
