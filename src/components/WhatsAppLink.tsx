"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function isComputer() {
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) return false;
  // iPads can identify themselves as Macs, but Macs have no touch screen.
  return !(/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

// On computers wa.me redirects to api.whatsapp.com, which some internet connections cannot resolve,
// so go straight to WhatsApp Web. Phones keep wa.me because it opens the app.
export function WhatsAppLink({ href, webHref, className, children }: { href: string; webHref: string; className: string; children: React.ReactNode }) {
  const computer = useSyncExternalStore(subscribe, isComputer, () => false);
  return <a className={className} href={computer ? webHref : href} target="_blank" rel="noreferrer">{children}</a>;
}
