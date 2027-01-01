"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useSidebar } from "@/components/ui/sidebar";
import {
  publications,
  scholarProfile,
  underReviewManuscripts,
} from "@/lib/publications";

const routes = [
  { href: "/", label: "Overview", region: "Overview" },
  { href: "/publications", label: "Publications", region: "Research" },
  { href: "/projects", label: "Research & Projects", region: "Projects" },
  { href: "/experience", label: "Experience", region: "Experience" },
  { href: "/about", label: "Education & CV", region: "Education" },
  { href: "/skills", label: "Skills", region: "Skills" },
  { href: "/personal", label: "Personal", region: "Personal Corner" },
  { href: "/contact", label: "Contact", region: "Contact" },
];

export function CosmicNav() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const { toggleSidebar } = useSidebar();
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);
  const open = (search: boolean) => {
    setQuery("");
    setSearching(search);
    dialog.current?.showModal();
    if (search) requestAnimationFrame(() => input.current?.focus());
  };
  const term = query.trim().toLowerCase();
  const results = [
    ...routes.map((r) => ({ ...r, keywords: r.region })),
    ...[...publications, ...underReviewManuscripts].map((p) => ({
      href: "/publications#" + p.id,
      label: p.title,
      keywords: [p.code, p.venue, p.venueShort, ...p.authors].join(" "),
    })),
  ].filter((r) => (r.label + " " + r.keywords).toLowerCase().includes(term));
  const links = routes.map((r) => (
    <Link
      key={r.href}
      href={r.href}
      aria-current={pathname === r.href ? "page" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {r.label}
    </Link>
  ));
  return (
    <header id="top" className="mast">
      <div className="tools">
        <div>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => open(false)}
          >
            <Menu size={22} />
          </button>
          <button
            type="button"
            aria-label="Search portfolio"
            onClick={() => open(true)}
          >
            <Search size={19} />
          </button>
        </div>
        <Link className="signature" href="/">
          <span>Satabarto</span> Sarkar
        </Link>
        <div>
          <a href={scholarProfile}>Google Scholar</a>
          <a href="https://github.com/satabartosarkar123">GitHub</a>
          <button type="button" onClick={toggleSidebar}>
            AI Twin
          </button>
        </div>
      </div>
      <nav aria-label="Main">{links}</nav>
      <dialog
        ref={dialog}
        aria-label={searching ? "Search portfolio" : "Sections"}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {searching ? (
          <>
            <input
              ref={input}
              type="search"
              aria-label="Search sections and papers"
              placeholder="Search sections and papers"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {results.length === 0 && (
              <p>No matches. Try a title or an author.</p>
            )}
            {results.map((r) => (
              <Link
                href={r.href}
                key={r.href}
                onClick={(event) => {
                  dialog.current?.close();
                  // A filter can remove the requested paper from the current archive.
                  const id = r.href.split("#")[1];
                  if (
                    pathname === "/publications" &&
                    id &&
                    !document.getElementById(id)
                  ) {
                    event.preventDefault();
                    window.location.assign(
                      "/publications?paper=" + id + "#" + id,
                    );
                  }
                }}
              >
                {r.label}
              </Link>
            ))}
          </>
        ) : (
          <nav aria-label="Sections">
            {links}
            <a href={scholarProfile}>Google Scholar</a>
          </nav>
        )}
      </dialog>
    </header>
  );
}
