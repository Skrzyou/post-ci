import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Prowadzacy() {
  return (
    <section className="border-b border-border bg-surface px-6 py-28">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="text-balance font-heading text-3xl font-semibold md:max-w-[24ch]">
          Za POST-CI LAB odpowiadamy osobiście
        </h2>

        <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden md:aspect-[2.2/1]">
          <Image
            src="/images/duet-radio-afera.jpg"
            alt="Krzysztof Skrzypczak i Jakub Giełbaga w studiu Radia Afera, w koszulkach z hasztagami ZHaliNieZFolderu i ODRADZAM"
            fill
            sizes="(min-width: 1100px) 1052px, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Krzysztof Skrzypczak i Jakub Giełbaga, studio Radia Afera.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="bg-background p-8">
            <p className="font-mono text-sm text-accent-text">Krzysztof Skrzypczak - #ZHaliNieZFolderu</p>
            <p className="mt-2 text-lg font-medium">&bdquo;Z hali, nie z folderu&rdquo;</p>
            <p className="mt-3 text-pretty text-muted-foreground">
              Nie zna operacji wyłącznie z audytów. Przeszedł drogę od operatora do zarządzania firmą.
              Dziś pracuje z firmami nad problemami, które wracają mimo kolejnych prób naprawy. W
              POST-CI kwalifikuje problemy, dobiera ludzi do stołu i prowadzi pracę nad decyzją na 30
              dni.
            </p>
          </div>
          <div className="bg-background p-8">
            <p className="font-mono text-sm text-accent-text">Jakub Giełbaga</p>
            <p className="mt-2 text-lg font-medium">&bdquo;#ODRADZAM chaos w procesach&rdquo;</p>
            <p className="mt-3 text-pretty text-muted-foreground">
              Współtwórca metody, dba o powtarzalność formatu, perspektywa przepływów pieniężnych,
              przepustowości i decyzji zarządczych.
            </p>
          </div>
        </div>

        <Link
          href="/o-nas"
          className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
        >
          Więcej o nas
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
