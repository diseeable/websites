"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

type MenuKey = null | "product" | "solutions" | "resources";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function toggleMenu(key: MenuKey) {
    setOpenMenu((prev) => (prev === key ? null : key));
  }

  return (
    <>
      <nav className="nav" ref={navRef}>
        <Link href="/" className="nav-logo">
          {/* TODO: copy */}
          CompanyName
        </Link>

        <ul className="nav-links">
          <li>
            <button
              className={`nav-trigger${pathname.startsWith("/product") ? " active" : ""}`}
              onClick={() => toggleMenu("product")}
              aria-expanded={openMenu === "product"}
              aria-haspopup="true"
            >
              Product ▾
            </button>
          </li>
          <li>
            <button
              className={`nav-trigger${pathname.startsWith("/solutions") ? " active" : ""}`}
              onClick={() => toggleMenu("solutions")}
              aria-expanded={openMenu === "solutions"}
              aria-haspopup="true"
            >
              Solutions ▾
            </button>
          </li>
          <li>
            <button
              className={`nav-trigger${(pathname.startsWith("/blog") || pathname.startsWith("/resources") || pathname.startsWith("/customers") || pathname.startsWith("/press")) ? " active" : ""}`}
              onClick={() => toggleMenu("resources")}
              aria-expanded={openMenu === "resources"}
              aria-haspopup="true"
            >
              Resources ▾
            </button>
          </li>
          <li>
            <Link href="/pricing" className={pathname === "/pricing" ? "active" : ""}>
              Pricing
            </Link>
          </li>
          <li>
            <Link href="/customers" className={pathname.startsWith("/customers") ? "active" : ""}>
              Customers
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <Link href="/login" className="nav-login">
            Log in
          </Link>
          <Link href="/demo" className="btn-primary">
            Book a demo
          </Link>
          <button
            className="nav-hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mega-menus */}
        <div className={`mega-menu${openMenu === "product" ? " open" : ""}`}>
          <div>
            <p className="mega-menu-group-title">Modules</p>
            <Link href="/product/analytics" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Analytics</Link>
            <Link href="/product/automation" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Automation</Link>
            <Link href="/product/integrations" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Integrations</Link>
            <Link href="/product/security" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Security</Link>
          </div>
          <div>
            <p className="mega-menu-group-title">Overview</p>
            <Link href="/product" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Platform Overview</Link>
            <Link href="/pricing" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Pricing</Link>
          </div>
        </div>

        <div className={`mega-menu${openMenu === "solutions" ? " open" : ""}`}>
          <div>
            <p className="mega-menu-group-title">By Industry</p>
            <Link href="/solutions/financial-services" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Financial Services</Link>
            <Link href="/solutions/healthcare" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Healthcare</Link>
            <Link href="/solutions/retail" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Retail</Link>
            <Link href="/solutions/technology" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Technology</Link>
          </div>
          <div>
            <p className="mega-menu-group-title">By Role</p>
            <Link href="/solutions/for-revenue-ops" className="mega-menu-link" onClick={() => setOpenMenu(null)}>For Revenue Ops</Link>
            <Link href="/solutions/for-it-ops" className="mega-menu-link" onClick={() => setOpenMenu(null)}>For IT Ops</Link>
            <Link href="/solutions/for-finance" className="mega-menu-link" onClick={() => setOpenMenu(null)}>For Finance</Link>
          </div>
          <div>
            <p className="mega-menu-group-title">All Solutions</p>
            <Link href="/solutions" className="mega-menu-link" onClick={() => setOpenMenu(null)}>View All Solutions</Link>
          </div>
        </div>

        <div className={`mega-menu${openMenu === "resources" ? " open" : ""}`}>
          <div>
            <p className="mega-menu-group-title">Learn</p>
            <Link href="/blog" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Blog</Link>
            <Link href="/resources" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Resources</Link>
          </div>
          <div>
            <p className="mega-menu-group-title">Social Proof</p>
            <Link href="/customers" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Customer Stories</Link>
            <Link href="/press" className="mega-menu-link" onClick={() => setOpenMenu(null)}>Press</Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`nav-mobile${mobileOpen ? " open" : ""}`}>
        <span className="nav-mobile-section">Product</span>
        <Link href="/product" onClick={() => setMobileOpen(false)}>Platform Overview</Link>
        <Link href="/product/analytics" onClick={() => setMobileOpen(false)}>Analytics</Link>
        <Link href="/product/automation" onClick={() => setMobileOpen(false)}>Automation</Link>
        <Link href="/product/integrations" onClick={() => setMobileOpen(false)}>Integrations</Link>
        <Link href="/product/security" onClick={() => setMobileOpen(false)}>Security</Link>

        <span className="nav-mobile-section">Solutions</span>
        <Link href="/solutions/financial-services" onClick={() => setMobileOpen(false)}>Financial Services</Link>
        <Link href="/solutions/healthcare" onClick={() => setMobileOpen(false)}>Healthcare</Link>
        <Link href="/solutions/retail" onClick={() => setMobileOpen(false)}>Retail</Link>
        <Link href="/solutions/technology" onClick={() => setMobileOpen(false)}>Technology</Link>
        <Link href="/solutions/for-revenue-ops" onClick={() => setMobileOpen(false)}>For Revenue Ops</Link>
        <Link href="/solutions/for-it-ops" onClick={() => setMobileOpen(false)}>For IT Ops</Link>
        <Link href="/solutions/for-finance" onClick={() => setMobileOpen(false)}>For Finance</Link>

        <span className="nav-mobile-section">Resources</span>
        <Link href="/blog" onClick={() => setMobileOpen(false)}>Blog</Link>
        <Link href="/resources" onClick={() => setMobileOpen(false)}>Resources</Link>
        <Link href="/customers" onClick={() => setMobileOpen(false)}>Customers</Link>
        <Link href="/press" onClick={() => setMobileOpen(false)}>Press</Link>

        <Link href="/pricing" onClick={() => setMobileOpen(false)}>Pricing</Link>
        <Link href="/login" onClick={() => setMobileOpen(false)}>Log in</Link>
        <Link href="/demo" className="btn-primary" style={{ textAlign: "center" }} onClick={() => setMobileOpen(false)}>
          Book a demo
        </Link>
      </div>
    </>
  );
}
