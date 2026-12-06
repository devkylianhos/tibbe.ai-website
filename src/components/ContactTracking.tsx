"use client";

import { useEffect } from "react";
import { trackBookingEvent, trackContactEvent, type ContactSource } from "@/lib/analytics";

const bookingPaths = new Set(["/kennismaken", "/en/book-a-call"]);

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
      } else if (url.origin === window.location.origin && bookingPaths.has(url.pathname)) {
        // A click to the booking page is not a booking; booking_completed only comes from Calendly.
        const position = source === "founder" ? "approach" : source === "contact" ? "closing" : source;
        trackBookingEvent("booking_cta_click", { position, service: url.searchParams.get("bron") ?? "none" });
      } else if (url.origin === window.location.origin && url.hash === "#contact") {
        trackContactEvent("contact_click", source);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
