"use client";

import { useState } from "react";

// The "Includes" list on an expertise card. On phones and tablets only the first few roles
// show, with a "See more" button for the rest, so the swipe cards stay short. On desktop
// every role shows and the button is hidden.
const VISIBLE = 3;

export default function RoleList({ roles }: { roles: string[] }) {
  const [open, setOpen] = useState(false);
  const extra = roles.length - VISIBLE;

  return (
    <>
      <ul className="mt-4">
        {roles.map((r, i) => (
          <li
            key={r}
            className={`items-center gap-3 border-b border-mint-line py-3 text-body ${
              i < VISIBLE || open ? "flex" : "hidden lg:flex"
            }`}
          >
            <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-paper" />
            {r}
          </li>
        ))}
      </ul>

      {extra > 0 && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-4 inline-flex items-center gap-2 text-label text-forest transition-colors hover:text-leaf lg:hidden"
        >
          {open ? "See less" : `See more (${extra})`}
          <svg
            aria-hidden
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      )}
    </>
  );
}
