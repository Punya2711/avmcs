import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useMountPoint } from "./useMountPoint";

/** Adds a "Media" link to the existing header menu, next to the Contact item. */
export const MediaNavLink: React.FC = () => {
  const host = useMountPoint(() => {
    const nav = document.querySelector("header nav") || document.querySelector("nav");
    if (!nav) return null;
    const contact = Array.from(nav.querySelectorAll("a,button")).find((e) =>
      /^\s*contact/i.test(e.textContent || "")
    );
    if (contact && contact.parentElement) return { parent: contact.parentElement, before: contact };
    return { parent: nav, before: null };
  }, "contents");
  const [cls, setCls] = useState("");

  useEffect(() => {
    if (!host) return;
    const nav = host.closest("nav");
    const links = Array.from(nav?.querySelectorAll("a,button") ?? []).filter((e) => !host.contains(e));
    const sample = links.find((e) => /about|visa|ielts/i.test(e.textContent || "")) || links[0];
    setCls(sample?.className || "text-sm font-bold text-[#0B0958] hover:text-[#E60000]");
  }, [host]);

  if (!host) return null;
  return createPortal(<a href="/media" className={cls}>Media</a>, host);
};