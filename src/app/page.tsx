import { Hero } from "@/components/sections/Hero";
import { NieMusiszSieTlumaczyc } from "@/components/sections/NieMusiszSieTlumaczyc";
import { BrzmiZnajomo } from "@/components/sections/BrzmiZnajomo";
import { Sciezki } from "@/components/sections/Sciezki";
import { CzegoNieRobimyPrzyStole } from "@/components/sections/CzegoNieRobimyPrzyStole";
import { AktaPostCi } from "@/components/sections/AktaPostCi";
import { Dowody } from "@/components/sections/Dowody";
import { JakDziala } from "@/components/sections/JakDziala";
import { CzyToDlaWas } from "@/components/sections/CzyToDlaWas";
import { Prowadzacy } from "@/components/sections/Prowadzacy";
import { FaqHome } from "@/components/sections/FaqHome";
import { Ekosystem } from "@/components/sections/Ekosystem";
import { CtaKoncowe } from "@/components/sections/CtaKoncowe";

export default function Home() {
  return (
    <>
      <Hero />
      <NieMusiszSieTlumaczyc />
      <BrzmiZnajomo />
      <Sciezki />
      <AktaPostCi />
      <Dowody />
      <JakDziala />
      <CzyToDlaWas />
      <CzegoNieRobimyPrzyStole />
      <Prowadzacy />
      <FaqHome />
      <Ekosystem />
      <CtaKoncowe />
    </>
  );
}
