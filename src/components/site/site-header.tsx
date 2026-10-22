import { BrandMark } from "@/components/site/brand-mark";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Phone, MessageSquare, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { solutions } from "@/lib/solutions";
import { services } from "@/lib/services";
import { PHONE_DISPLAY, PHONE_SMS, PHONE_TEL } from "@/lib/contact";

/**
 * One ordered list drives both menus, so the desktop bar and the phone sheet
 * always show the same items in the same order. "group" items open a panel
 * (Services, Solutions) instead of linking straight to a page.
 */
type NavItem =
  | { kind: "group"; group: "solutions" | "services"; label: string }
  | { kind: "link"; to: "/about" | "/projects" | "/cool-tech" | "/pricing" | "/contact"; label: string };

const nav: NavItem[] = [
  { kind: "link", to: "/about", label: "About" },
  { kind: "group", group: "services", label: "Services" },
  { kind: "group", group: "solutions", label: "Solutions" },
  { kind: "link", to: "/projects", label: "Projects" },
  { kind: "link", to: "/cool-tech", label: "Cool Tech" },
  { kind: "link", to: "/pricing", label: "Pricing" },
  { kind: "link", to: "/contact", label: "Contact" },
];

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" onClick={onClick} aria-label="3BI home">
      <BrandMark />
      <span className="font-display text-base font-semibold tracking-tight">Ʒʙɪ</span>
    </Link>
  );
}

function SolutionsMenu() {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="bg-transparent">Solutions</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-[560px] grid-cols-2 gap-1 p-3">
          {solutions.map((s) => (
            <li key={s.slug}>
              <a href={s.url} target="_blank" rel="noopener" className="flex gap-3 rounded-md p-3 transition-colors hover:bg-surface">
                <s.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <span className="flex items-center gap-1 text-sm font-medium">{s.name}<ArrowUpRight className="size-3 text-muted-foreground" /></span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{s.tagline}</span>
                </span>
              </a>
            </li>
          ))}
          <li className={`${solutions.length % 2 ? "" : "col-span-2 "}border-t border-border pt-2`}>
            <Link to="/solutions" className="block rounded-md p-2 text-sm text-primary hover:bg-surface">See all solutions →</Link>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function ServicesMenu() {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="bg-transparent">Services</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-[560px] grid-cols-2 gap-1 p-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to="/services/$slug" params={{ slug: s.slug }} className="flex gap-3 rounded-md p-3 transition-colors hover:bg-surface">
                <s.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <span className="block text-sm font-medium">{s.title}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{s.short}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="col-span-2 border-t border-border pt-2">
            <Link to="/services" className="block rounded-md p-2 text-sm text-primary hover:bg-surface">See all services →</Link>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function SolutionsGroup({ close }: { close: () => void }) {
  return (
    <AccordionItem value="solutions">
      <AccordionTrigger className="py-4 text-base">Solutions</AccordionTrigger>
      <AccordionContent>
        {solutions.map((s) => (
          <a key={s.slug} href={s.url} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 text-sm text-muted-foreground">
            <s.icon className="size-4 text-primary" /> {s.name}
            <ArrowUpRight className="size-3" />
          </a>
        ))}
        <Link to="/solutions" onClick={close} className="flex min-h-11 items-center text-sm text-primary">All solutions →</Link>
      </AccordionContent>
    </AccordionItem>
  );
}

function ServicesGroup({ close }: { close: () => void }) {
  return (
    <AccordionItem value="services">
      <AccordionTrigger className="py-4 text-base">Services</AccordionTrigger>
      <AccordionContent>
        {services.map((s) => (
          <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} onClick={close} className="flex min-h-11 items-center gap-3 text-sm text-muted-foreground">
            <s.icon className="size-4 text-primary" /> {s.title}
          </Link>
        ))}
        <Link to="/services" onClick={close} className="flex min-h-11 items-center text-sm text-primary">All services →</Link>
      </AccordionContent>
    </AccordionItem>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {nav.map((item) =>
              item.kind === "group" ? (
                item.group === "services" ? <ServicesMenu key="services" /> : <SolutionsMenu key="solutions" />
              ) : (
                <NavigationMenuItem key={item.to}>
                  <Link to={item.to} className="px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
                    {item.label}
                  </Link>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={PHONE_TEL} className="text-sm text-muted-foreground hover:text-foreground">{PHONE_DISPLAY}</a>
          <Button asChild size="sm"><Link to="/get-started">Get started</Link></Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button type="button" aria-label="Open menu" className="grid size-11 place-items-center rounded-md border border-border lg:hidden">
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-sm">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <div className="flex h-16 items-center border-b border-border px-5"><Logo onClick={close} /></div>
            <nav className="flex-1 overflow-y-auto px-5 py-2">
              <Accordion type="multiple">
                {nav.map((item) =>
                  item.kind === "group" ? (
                    item.group === "services" ? <ServicesGroup key="services" close={close} /> : <SolutionsGroup key="solutions" close={close} />
                  ) : (
                    <Link key={item.to} to={item.to} onClick={close} className="flex min-h-14 items-center border-b border-border text-base" activeProps={{ className: "text-primary" }}>
                      {item.label}
                    </Link>
                  ),
                )}
              </Accordion>
            </nav>
            <div className="grid gap-2 border-t border-border p-4">
              <Button asChild size="lg"><Link to="/get-started" onClick={close}>Get started — it's free to chat</Link></Button>
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="outline" size="lg"><a href={PHONE_TEL}><Phone className="size-4" /> Call</a></Button>
                <Button asChild variant="outline" size="lg"><a href={PHONE_SMS}><MessageSquare className="size-4" /> Text</a></Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
