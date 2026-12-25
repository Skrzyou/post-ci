import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export function KtoJestKim() {
  return (
    <section className="border-b border-border bg-surface px-6 py-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[5fr_7fr]">
          <Reveal>
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src="/images/duet-radio-afera.jpg"
                alt="Krzysztof Skrzypczak i Jakub Giełbaga razem w studiu Radia Afera, w koszulkach z hasztagami ZHaliNieZFolderu i ODRADZAM"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal delay={0.06}>
              <div className="bg-background p-8">
                <p className="font-mono text-sm text-accent-text">Krzysztof Skrzypczak - #ZHaliNieZFolderu</p>
                <p className="mt-1 text-lg font-medium">&bdquo;Z hali, nie z folderu&rdquo;</p>
                <p className="mt-3 text-pretty text-muted-foreground">
                  Nie zna operacji wyłącznie z audytów. Przeszedł drogę od operatora do zarządzania firmą.
                  Dziś pracuje z firmami nad problemami, które wracają mimo kolejnych prób naprawy.
                </p>
                <p className="mt-3 text-pretty text-muted-foreground">
                  W POST-CI kwalifikuje problemy, dobiera ludzi do stołu i prowadzi pracę nad decyzją na
                  30 dni.
                </p>
                <Link
                  href="https://linkedin.com/in/krzysztof-skrzypczak-354ba5174"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-medium text-accent-text hover:underline"
                >
                  LinkedIn ↗
                </Link>
                <Link
                  href="https://zhaliniezfolderu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-6 mt-4 inline-block text-sm font-medium text-accent-text hover:underline"
                >
                  zhaliniezfolderu.com ↗
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="bg-background p-8">
                <p className="font-mono text-sm text-accent-text">Jakub Giełbaga</p>
                <p className="mt-1 text-lg font-medium">&bdquo;#ODRADZAM chaos w procesach&rdquo;</p>
                <p className="mt-3 text-pretty text-muted-foreground">
                  Współtworzy metodę od początku i pilnuje, żeby dało się ją powtarzać za każdym razem tak
                  samo. Patrzy na problem firmy od strony liczb - przepływów pieniężnych, przepustowości i
                  decyzji zarządczych.
                </p>
                <Link
                  href="https://linkedin.com/in/jakubgielbaga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-medium text-accent-text hover:underline"
                >
                  LinkedIn ↗
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
