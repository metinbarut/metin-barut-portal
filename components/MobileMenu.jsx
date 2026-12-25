"use client";

import { useEffect, useRef } from "react";

/** Phone and tablet menu. Closes after a link is chosen, on an outside press and on Escape. */
export default function MobileMenu({ label, links }) {
  const menu = useRef(null);

  useEffect(() => {
    function closeOutside(event) {
      if (!menu.current?.contains(event.target)) menu.current?.removeAttribute("open");
    }
    function closeOnEscape(event) {
      if (event.key !== "Escape" || !menu.current?.open) return;
      const hadFocus = menu.current.contains(document.activeElement);
      menu.current.open = false;
      if (hadFocus) menu.current.querySelector("summary").focus();
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <details className="mobile-menu" ref={menu}>
      <summary>{label} <span aria-hidden="true">+</span></summary>
      <nav className="mobile-menu-links" aria-label={label}>
        {links.map(([text, href]) => (
          <a key={href} href={href} onClick={() => { menu.current.open = false; }}>{text}</a>
        ))}
      </nav>
    </details>
  );
}
