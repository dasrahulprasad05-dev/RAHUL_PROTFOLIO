"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Menu, X, ArrowUpRight, ChevronDown, FolderGit2 } from "lucide-react";
import { Github, Linkedin, Instagram } from "@/components/Icons";
import { api } from "@/lib/api";
import { fallbackProjects } from "@/lib/fallbackData";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Projects", hasProjectsMenu: true },
  { href: "/lab", label: "Lab" },
  { href: "/journey", label: "Journey" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface NavProjectItem {
  slug: string;
  title: string;
  category: string;
}

const defaultProjectItems: NavProjectItem[] = fallbackProjects
  .filter((p) => p.featured)
  .slice(0, 5)
  .map((p) => ({ slug: p.slug, title: p.title, category: p.category }));

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopProjectsOpen, setDesktopProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(true);
  const [featuredProjects, setFeaturedProjects] = useState<NavProjectItem[]>(defaultProjectItems);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const wasMobileOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    api
      .getProjects({ featured: "true" })
      .then((data) => {
        if (data && data.length > 0) {
          setFeaturedProjects(
            data.slice(0, 5).map((p) => ({
              slug: p.slug,
              title: p.title,
              category: p.category,
            }))
          );
        }
      })
      .catch(() => {
        // Keep fallback featured projects
      });
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopProjectsOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open and restore focus on close
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (wasMobileOpenRef.current && !mobileOpen) {
      menuButtonRef.current?.focus();
    }
    wasMobileOpenRef.current = mobileOpen;
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close menus on Escape key and outside click (desktop dropdown)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDesktopProjectsOpen(false);
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(e.target as Node)
      ) {
        setDesktopProjectsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? "backdrop-blur-xl border-b border-[var(--color-border)] shadow-sm"
            : "md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b border-[var(--color-border-subtle)] md:border-b-0"
        }`}
        style={{
          backgroundColor: mobileOpen
            ? "var(--color-surface)"
            : scrolled
            ? "color-mix(in oklab, var(--color-surface) 95%, transparent)"
            : "color-mix(in oklab, var(--color-surface) 88%, transparent)",
        }}
      >
        <nav
          aria-label="Primary"
          className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2"
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-mono font-bold text-base sm:text-lg tracking-tight hover:text-[var(--color-brand)] transition-colors flex items-center gap-1 shrink-0"
          >
            <span>RAHUL</span>
            <span className="text-[var(--color-brand)]">.DEV</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1 min-w-0">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.href);

              if (link.hasProjectsMenu) {
                return (
                  <div
                    key={link.href}
                    ref={desktopDropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover)").matches) {
                        setDesktopProjectsOpen(true);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.matchMedia("(hover: hover)").matches) {
                        setDesktopProjectsOpen(false);
                      }
                    }}
                  >
                    <div
                      className={`relative flex items-center rounded-lg transition-colors ${
                        isActive
                          ? "text-[var(--color-brand)] font-semibold"
                          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]"
                      }`}
                    >
                      <Link
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        className="pl-2.5 lg:pl-3.5 pr-1 py-2 text-xs lg:text-sm font-medium whitespace-nowrap"
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDesktopProjectsOpen((prev) => !prev)}
                        aria-expanded={desktopProjectsOpen}
                        aria-controls="desktop-projects-menu"
                        aria-label="Toggle projects list"
                        className="pr-2 pl-0.5 py-2 text-current hover:text-[var(--color-brand)] transition-colors"
                      >
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            desktopProjectsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isActive && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute inset-0 rounded-lg bg-[var(--color-brand-glow)] pointer-events-none"
                          style={{ zIndex: -1 }}
                          transition={{ type: "spring", stiffness: 350, damping: 32 }}
                        />
                      )}
                    </div>

                    {/* Desktop Projects Dropdown */}
                    <AnimatePresence>
                      {desktopProjectsOpen && (
                        <motion.div
                          id="desktop-projects-menu"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 top-full pt-2 w-72 z-50"
                        >
                          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-xl p-2 space-y-1">
                            <Link
                              href="/work"
                              onClick={() => setDesktopProjectsOpen(false)}
                              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono font-semibold text-[var(--color-brand)] bg-[var(--color-brand-glow)] hover:opacity-90 transition-opacity"
                            >
                              <span className="flex items-center gap-2">
                                <FolderGit2 size={14} /> All Projects & Case Studies
                              </span>
                              <ArrowUpRight size={13} />
                            </Link>
                            <div className="pt-1 border-t border-[var(--color-border-subtle)] space-y-0.5">
                              {featuredProjects.map((proj) => {
                                const projActive = pathname === `/work/${proj.slug}`;
                                return (
                                  <Link
                                    key={proj.slug}
                                    href={`/work/${proj.slug}`}
                                    aria-current={projActive ? "page" : undefined}
                                    onClick={() => setDesktopProjectsOpen(false)}
                                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors ${
                                      projActive
                                        ? "bg-[var(--color-brand-glow)] text-[var(--color-brand)] font-semibold"
                                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]"
                                    }`}
                                  >
                                    <span className="truncate font-medium">{proj.title}</span>
                                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] shrink-0">
                                      {proj.category}
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-2.5 lg:px-3.5 py-2 text-xs lg:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[var(--color-brand)] font-semibold"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-lg bg-[var(--color-brand-glow)] pointer-events-none"
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 350, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/resume"
              aria-current={isLinkActive("/resume") ? "page" : undefined}
              className={`hidden md:flex items-center gap-1 text-xs lg:text-sm font-medium px-2.5 lg:px-3 py-1.5 rounded-lg border transition-all whitespace-nowrap ${
                isLinkActive("/resume")
                  ? "border-[var(--color-brand)] text-[var(--color-brand)] bg-[var(--color-brand-glow)] font-semibold"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] border-[var(--color-border-subtle)] hover:border-[var(--color-brand)]"
              }`}
            >
              Resume <ArrowUpRight size={13} />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--color-border-subtle)] hover:border-[var(--color-border)] hover:bg-[var(--color-surface-alt)] transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {theme === "dark" ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Sun size={17} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Moon size={17} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-alt)] transition-colors text-[var(--color-text-primary)]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[65] bg-black/50 backdrop-blur-xs md:hidden"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.div
              key="mobile-nav-drawer"
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 w-full max-w-sm z-[70] md:hidden flex flex-col border-l border-[var(--color-border)] shadow-2xl overflow-hidden"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              {/* Drawer Header */}
              <div className="h-16 px-4 sm:px-6 flex items-center justify-between border-b border-[var(--color-border)] shrink-0">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono font-bold text-base tracking-tight flex items-center gap-1"
                >
                  <span>RAHUL</span>
                  <span className="text-[var(--color-brand)]">.DEV</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-alt)] text-[var(--color-text-primary)] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable Navigation Content */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between gap-6">
                <nav aria-label="Mobile Primary" className="flex flex-col gap-1.5 w-full">
                  {navLinks.map((link) => {
                    const isActive = isLinkActive(link.href);

                    if (link.hasProjectsMenu) {
                      return (
                        <div key={link.href} className="space-y-1.5">
                          <div className="flex items-center gap-1.5">
                            <Link
                              href={link.href}
                              aria-current={isActive ? "page" : undefined}
                              onClick={() => setMobileOpen(false)}
                              className={`flex-1 flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-xl font-mono text-base font-semibold transition-colors ${
                                isActive
                                  ? "bg-[var(--color-brand-glow)] text-[var(--color-brand)] border border-[var(--color-brand)]/30"
                                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]"
                              }`}
                            >
                              <span>{link.label}</span>
                              {isActive && (
                                <span className="w-2 h-2 rounded-full bg-[var(--color-brand)]" />
                              )}
                            </Link>
                            <button
                              type="button"
                              onClick={() => setMobileProjectsOpen((prev) => !prev)}
                              aria-expanded={mobileProjectsOpen}
                              aria-controls="mobile-projects-submenu"
                              aria-label={
                                mobileProjectsOpen
                                  ? "Collapse featured projects"
                                  : "Expand featured projects"
                              }
                              className="flex items-center justify-center w-11 min-h-[44px] rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)]/60 text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] transition-colors shrink-0"
                            >
                              <ChevronDown
                                size={18}
                                className={`transition-transform duration-200 ${
                                  mobileProjectsOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>

                          {mobileProjectsOpen && (
                            <div
                              id="mobile-projects-submenu"
                              className="ml-3 pl-3 border-l-2 border-[var(--color-border)] space-y-1 py-1"
                            >
                              <Link
                                href="/work"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between min-h-[40px] px-3 py-2 rounded-lg text-xs font-mono font-semibold text-[var(--color-brand)] hover:bg-[var(--color-brand-glow)] transition-colors"
                              >
                                <span>View All Projects</span>
                                <ArrowUpRight size={14} />
                              </Link>
                              {featuredProjects.map((proj) => {
                                const projActive = pathname === `/work/${proj.slug}`;
                                return (
                                  <Link
                                    key={proj.slug}
                                    href={`/work/${proj.slug}`}
                                    aria-current={projActive ? "page" : undefined}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center justify-between gap-2 min-h-[40px] px-3 py-2 rounded-lg text-sm transition-colors ${
                                      projActive
                                        ? "bg-[var(--color-brand-glow)] text-[var(--color-brand)] font-semibold"
                                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]"
                                    }`}
                                  >
                                    <span className="truncate">{proj.title}</span>
                                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] shrink-0">
                                      {proj.category}
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-xl font-mono text-base font-semibold transition-colors ${
                          isActive
                            ? "bg-[var(--color-brand-glow)] text-[var(--color-brand)] border border-[var(--color-brand)]/30"
                            : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-[var(--color-brand)]" />
                        )}
                      </Link>
                    );
                  })}

                  <div className="pt-2">
                    <Link
                      href="/resume"
                      aria-current={isLinkActive("/resume") ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-xl font-mono text-base font-semibold transition-colors border ${
                        isLinkActive("/resume")
                          ? "bg-[var(--color-brand-glow)] text-[var(--color-brand)] border-[var(--color-brand)]"
                          : "text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-alt)] border-[var(--color-border-subtle)]"
                      }`}
                    >
                      <span>Resume</span>
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </nav>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-mono text-[var(--color-text-muted)] shrink-0">
                  <span>© {new Date().getFullYear()} Rahul Prasad Das</span>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://github.com/dasrahulprasad05-dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-alt)] transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href="https://linkedin.com/in/rahul-prasad-das"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-alt)] transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href="https://www.instagram.com/the___cyber__rahul/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-alt)] transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
