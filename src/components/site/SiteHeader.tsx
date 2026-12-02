import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { suiteApps } from "@/data/apps";
import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", key: "home" },
  { to: "/solutions", key: "solutions" },
  { to: "/vision", key: "vision" },
  { to: "/support", key: "support" },
] as const;

const linkCls = "rounded-full px-4 py-2 text-[15px] font-medium text-white/70 transition-colors hover:text-white";

/** Menu déroulant « Nos solutions » : les logiciels CYTOVEX, avec leur page quand elle existe. */
function SolutionsMenu() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = path === "/solutions" || suiteApps.some((a) => a.page === path);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const enter = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(false), 160);
  };

  return (
    <div ref={ref} className="relative" onPointerEnter={(e) => e.pointerType === "mouse" && enter()} onPointerLeave={(e) => e.pointerType === "mouse" && leave()}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={cn(linkCls, "inline-flex items-center gap-1.5", active && "!text-white bg-white/10")}
      >
        {t.nav.solutions}
        <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full w-[min(92vw,560px)] -translate-x-1/2 pt-3">
          <div className="animate-in fade-in slide-in-from-top-2 overflow-hidden rounded-2xl border border-white/10 bg-night/[.97] backdrop-blur-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]">
            <p className="px-5 pt-4 text-xs font-semibold uppercase tracking-wider text-white/45">{t.nav.softwareMenu}</p>
            <ul className="grid gap-1 p-2 sm:grid-cols-2">
              {suiteApps.map((app) => {
                const body = (
                  <>
                    {app.icon ? (
                      <img src={app.icon} alt="" className="h-10 w-10 shrink-0 rounded-xl transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-dashed border-white/20">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: app.color }} />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block font-display font-semibold tracking-[0.05em] text-white">{app.name}</span>
                      <span className="block truncate text-xs text-white/60">{t.apps[app.id].domain}</span>
                      <span className="mt-0.5 block text-[11px]" style={{ color: app.page ? app.color : "rgba(255,255,255,.4)" }}>
                        {t.status[app.status]}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={app.id}>
                    {app.page ? (
                      <Link to={app.page} onClick={() => setOpen(false)} className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-white/10">
                        {body}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3 rounded-xl p-3 opacity-70">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link
              to="/solutions"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t.nav.allSolutions}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled || open ? "glass-dark border-white/10" : "border-transparent",
      )}
    >
      <div className="wrap flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Link to="/" onClick={close} aria-label={t.nav.homeLabel} className="group">
          <Logo tone="dark" className="[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:rotate-[120deg]" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.mainNav}>
          {NAV.map((item) =>
            item.key === "solutions" ? (
              <SolutionsMenu key={item.to} />
            ) : (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className={linkCls}
                activeProps={{ className: "!text-white bg-white/10" }}
              >
                {t.nav[item.key]}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
          <Link to="/contact" className="btn-primary glow-btn hidden h-10 rounded-full px-5 text-sm lg:inline-flex">
            {t.nav.contactCta}
          </Link>

          <button
            type="button"
            className="rounded-full p-2 text-white lg:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-in fade-in slide-in-from-top-2 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-night/[.97] lg:hidden" aria-label={t.nav.mobileNav}>
          <div className="wrap flex flex-col pb-5">
            {[...NAV, { to: "/contact", key: "contact" } as const].map((item) => (
              <div key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={close}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-white/75"
                  activeProps={{ className: "!text-white bg-white/10" }}
                >
                  {t.nav[item.key]}
                </Link>
                {item.key === "solutions" && (
                  <ul className="mb-2 ml-3 border-l border-white/10 pl-3">
                    {suiteApps
                      .filter((a) => a.page)
                      .map((app) => (
                        <li key={app.id}>
                          <Link
                            to={app.page!}
                            onClick={close}
                            className="flex items-center gap-3 rounded-xl px-3 py-2 text-white/75"
                            activeProps={{ className: "!text-white bg-white/10" }}
                          >
                            <img src={app.icon} alt="" className="h-7 w-7 rounded-lg" />
                            <span className="font-display text-[15px] font-semibold tracking-[0.05em]">{app.name}</span>
                            <span className="truncate text-xs text-white/50">{t.apps[app.id].domain}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
