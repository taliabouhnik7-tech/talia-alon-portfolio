"use client";

import Link from "next/link";

/**
 * Goes back to the home page. If the visitor came here from the home page, it returns
 * them to the exact place they were; otherwise it opens the work section.
 */
export default function BackLink({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Link
      href="/#work"
      className={className}
      onClick={(e) => {
        try {
          if (sessionStorage.getItem("prevPath") === "/" && window.history.length > 1) {
            e.preventDefault();
            window.history.back();
          }
        } catch {
          /* storage unavailable: the plain link still works */
        }
      }}
    >
      {children}
    </Link>
  );
}
