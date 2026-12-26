import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function Ekosystem() {
  return (
    <section className="border-b border-border px-6 py-16">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <p className="max-w-[64ch] text-pretty text-muted-foreground">
            Nie jesteś firmą ze zgłoszeniem, ale chcesz być częścią POST-CI?
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link
              href="/dla-partnerow"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent-text hover:underline"
            >
              Jestem partnerem instytucjonalnym
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/dla-specjalistow"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent-text hover:underline"
            >
              Chcę dołączyć jako praktyk
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-12 border-t border-border pt-12">
          <h2 className="text-balance font-heading text-2xl font-semibold">Fabryka nr 0</h2>
          <p className="mt-4 max-w-[64ch] text-pretty text-muted-foreground">
            Przez cały 2027 rok Krzysztof i Jakub zarządzają fikcyjną firmą produkcyjną na oczach
            wszystkich. Co tydzień jeden problem, który zna wiele polskich firm. Eksperci doradzają,
            zarząd decyduje, a symulacja liczy skutki.
          </p>
          <p className="mt-3 max-w-[64ch] text-pretty text-sm text-muted-foreground">
            To osobny projekt. Firma jest fikcyjna, dane są syntetyczne i nic z rozmów przy stole
            POST-CI tam nie trafia. Start 1 stycznia 2027, pierwszy problem 11 stycznia.
          </p>
          <Link
            href="https://fabrykanr0.pl"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-text hover:underline"
          >
            Zobacz Fabrykę nr 0
            <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
