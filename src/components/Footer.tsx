import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1100px] px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-[32ch]">
            <p className="font-heading text-lg font-semibold">POST-CI LAB</p>
            <p className="mt-2 text-sm text-muted-foreground text-pretty">
              Laboratorium pracy nad realnymi problemami MŚP. #ZHaliNieZFolderu
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            <Link href="/dla-firm" className="text-foreground/80 hover:text-foreground">
              Dla firm
            </Link>
            <Link href="/dla-partnerow" className="text-foreground/80 hover:text-foreground">
              Dla partnerów
            </Link>
            <Link href="/dla-specjalistow" className="text-foreground/80 hover:text-foreground">
              Dla praktyków
            </Link>
            <Link href="/metoda" className="text-foreground/80 hover:text-foreground">
              Jak pracujemy
            </Link>
            <Link href="/o-nas" className="text-foreground/80 hover:text-foreground">
              O POST-CI
            </Link>
            <Link href="/kontakt" className="text-foreground/80 hover:text-foreground">
              Kontakt
            </Link>
            <Link href="/polityka-prywatnosci" className="text-foreground/80 hover:text-foreground">
              Polityka prywatności
            </Link>
            <Link
              href="https://fabrykanr0.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 hover:text-foreground"
            >
              Fabryka nr 0 ↗
            </Link>
          </nav>

          <div className="text-sm text-muted-foreground">
            <p>Krzysztof Skrzypczak + Jakub Giełbaga</p>
            <p className="mt-1">Wrocław, Dolny Śląsk</p>
            <a href="mailto:kontakt@post-ci.com" className="mt-1 block text-accent-text hover:underline">
              kontakt@post-ci.com
            </a>
            <a href="tel:+48606133634" className="mt-1 block text-accent-text hover:underline">
              606 133 634
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} POST-CI LAB. Organizator: MGE Krzysztof Skrzypczak, NIP 6931524116.
        </p>
      </div>
    </footer>
  );
}
