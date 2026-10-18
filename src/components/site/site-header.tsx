import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, site, solutions } from "@/lib/site-content";

type Group = "solutions" | "services" | null;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<Group>(null);
  const [mobileGroup, setMobileGroup] = useState<Group>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setMenu(null);
  };

  const groups = [
    {
      id: "solutions" as const,
      label: "Solutions",
      all: "/solutions" as const,
      items: solutions.map((s) => ({ key: s.slug, icon: s.icon, title: s.name, desc: s.tagline, to: "/solutions/$slug" as const, slug: s.slug })),
    },
    {
      id: "services" as const,
      label: "Services",
      all: "/services" as const,
      items: services.map((s) => ({ key: s.slug, icon: s.icon, title: s.title, desc: s.summary, to: "/services/$slug" as const, slug: s.slug })),
    },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl"
      onMouseLeave={() => setMenu(null)}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2.5" onClick={close} aria-label="3BI home">
          <span className="glow-ring grid size-8 place-items-center rounded-md bg-surface font-display text-sm font-bold text-primary">3</span>
          <span className="font-display text-base font-semibold tracking-tight">Ʒʙɪ</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {groups.map((g) => (
            <div key={g.id} className="relative" onMouseEnter={() => setMenu(g.id)}>
              <button
                type="button"
                aria-expanded={menu === g.id}
                aria-haspopup="true"
                onClick={() => setMenu(menu === g.id ? null : g.id)}
                className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {g.label}
                <ChevronDown className={`size-3.5 transition-transform ${menu === g.id ? "rotate-180" : ""}`} />
              </button>
              {menu === g.id ? (
                <div className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-2">
                  <div className="panel grid grid-cols-2 gap-1 p-2 shadow-2xl">
                    {g.items.map((i) => (
                      <Link
                        key={i.key}
                        to={i.to}
                        params={{ slug: i.slug }}
                        onClick={close}
                        className="flex gap-3 rounded-md p-3 transition-colors hover:bg-accent focus-visible:bg-accent"
                      >
                        <i.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>
                          <span className="block text-sm font-medium">{i.title}</span>
                          <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">{i.desc}</span>
                        </span>
                      </Link>
                    ))}
                    <Link to={g.all} onClick={close} className="col-span-2 rounded-md p-3 text-center font-mono text-xs text-primary hover:bg-accent">
                      See all {g.label.toLowerCase()} →
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
          {[
            { to: "/projects" as const, label: "Projects" },
            { to: "/pricing" as const, label: "Pricing" },
            { to: "/about" as const, label: "About" },
            { to: "/contact" as const, label: "Contact" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onMouseEnter={() => setMenu(null)}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={site.phoneHref} className="flex items-center gap-1.5 px-2 font-mono text-xs text-muted-foreground hover:text-primary">
            <Phone className="size-3.5" /> {site.phone}
          </a>
          <Button asChild size="sm">
            <Link to="/get-started">Get started</Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-md border border-border lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div className="absolute inset-x-0 top-full z-50 flex flex-col bg-background lg:hidden" style={{ height: "calc(100dvh - 4rem)" }}>
          <nav className="flex-1 overflow-y-auto px-5 py-2" aria-label="Mobile">
            {groups.map((g) => (
              <div key={g.id} className="border-b border-border/60">
                <button
                  type="button"
                  aria-expanded={mobileGroup === g.id}
                  onClick={() => setMobileGroup(mobileGroup === g.id ? null : g.id)}
                  className="flex min-h-14 w-full items-center justify-between text-base font-medium"
                >
                  {g.label}
                  <ChevronDown className={`size-4 transition-transform ${mobileGroup === g.id ? "rotate-180" : ""}`} />
                </button>
                {mobileGroup === g.id ? (
                  <div className="pb-3">
                    {g.items.map((i) => (
                      <Link key={i.key} to={i.to} params={{ slug: i.slug }} onClick={close} className="flex min-h-12 items-center gap-3 rounded-md px-2 text-sm text-muted-foreground active:bg-accent">
                        <i.icon className="size-4 text-primary" /> {i.title}
                      </Link>
                    ))}
                    <Link to={g.all} onClick={close} className="flex min-h-12 items-center px-2 font-mono text-xs text-primary">
                      See all {g.label.toLowerCase()} →
                    </Link>
                  </div>
                ) : null}
              </div>
            ))}
            {[
              { to: "/projects" as const, label: "Projects" },
              { to: "/pricing" as const, label: "Pricing" },
              { to: "/about" as const, label: "About" },
              { to: "/contact" as const, label: "Contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} onClick={close} className="flex min-h-14 items-center border-b border-border/60 text-base font-medium">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-2 border-t border-border p-4">
            <Button asChild variant="outline" size="lg">
              <a href={site.phoneHref}><Phone className="size-4" /> Call us</a>
            </Button>
            <Button asChild size="lg">
              <Link to="/get-started" onClick={close}>Get started</Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
