import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="border-b border-border px-6 py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[7fr_5fr]">
          <div>
            <p className="font-mono text-sm tracking-normal text-accent-text">
              POST-CI LAB #ZHaliNieZFolderu
            </p>

            <h1 className="mt-8 flex flex-col gap-2">
              <span className="block text-balance font-heading text-4xl font-semibold leading-tight sm:text-5xl md:max-w-[16ch] md:text-[3.25rem]">
                Problem, który wraca od miesięcy.
              </span>
              <span className="block text-balance font-heading text-4xl font-semibold leading-tight sm:text-5xl md:max-w-[16ch] md:text-[3.25rem]">
                Jeden ruch do sprawdzenia w 30 dni.
              </span>
            </h1>

            <p className="mt-8 max-w-[52ch] text-pretty text-lg text-muted-foreground">
              Prowadzą to Krzysztof i Jakub z zaproszonymi praktykami. Na spotkaniu POST-CI LAB bierzemy
              jeden realny problem Twojej firmy, sprawdzamy, dlaczego ciągle wraca, i kończymy jednym
              ruchem do sprawdzenia w 30 dni.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button render={<Link href="/kontakt?jestem=firma-lab" />} nativeButton={false} size="lg">
                Zgłoś problem
              </Button>
              <Button
                render={<Link href="/dla-firm" />}
                nativeButton={false}
                size="lg"
                variant="outline"
              >
                Poznaj warunki udziału
              </Button>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Pierwszym krokiem jest sprawdzenie, czy Twój temat pasuje do POST-CI.
            </p>
          </div>

          <div className="relative aspect-[3/2] w-full overflow-hidden">
            <Image
              src="/images/hero-zamyslenie.jpg"
              alt="Uczestnik POST-CI LAB patrzy zamyślony na ścianę Master Mapy pokrytą karteczkami"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
