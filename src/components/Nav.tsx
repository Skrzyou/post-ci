"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/dla-firm", label: "Dla firm" },
  { href: "/dla-partnerow", label: "Dla partnerów" },
  { href: "/dla-specjalistow", label: "Dla praktyków" },
  { href: "/metoda", label: "Jak pracujemy" },
  { href: "/o-nas", label: "O POST-CI" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4">
        <Link href="/" className="font-heading text-lg font-semibold tracking-normal">
          POST-CI LAB
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Button
            render={<Link href="https://fabrykanr0.pl" target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
            size="sm"
            className="bg-highlight text-highlight-foreground hover:bg-highlight/80"
          >
            Fabryka nr 0
          </Button>
          <Button
            render={<Link href="/kontakt?jestem=firma-lab" />}
            nativeButton={false}
          >
            Zgłoś problem
          </Button>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Otwórz menu" />}
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="bg-background">
            <SheetHeader>
              <SheetTitle className="font-heading">POST-CI LAB</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 px-6 pb-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-foreground/80 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <Button
                render={<Link href="https://fabrykanr0.pl" target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
                size="sm"
                onClick={() => setOpen(false)}
                className="bg-highlight text-highlight-foreground hover:bg-highlight/80"
              >
                Fabryka nr 0
              </Button>
              <Button
                render={<Link href="/kontakt?jestem=firma-lab" />}
                nativeButton={false}
                onClick={() => setOpen(false)}
              >
                Zgłoś problem
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
