"use client";

import { useRef } from "react";

/** Phone menu. Closes after a choice, because most links stay on this page. */
export function SmallMenu({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <details className="small-menu" ref={menu}>
      <summary>Menu</summary>
      <nav
        aria-label="Main, small screens"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) menu.current?.removeAttribute("open");
        }}
      >
        {children}
      </nav>
    </details>
  );
}
