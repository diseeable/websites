"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about",     label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/jobs",      label: "Works" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="nav">
      <Link href="/" className="nav-logo">
        Tati
      </Link>

      <ul className="nav-links">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={pathname.startsWith(href) ? "active" : ""}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
