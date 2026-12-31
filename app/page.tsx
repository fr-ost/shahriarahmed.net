import { HomeContact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { HomeAbout, HomeResearch, HomeTools, HomeWriting } from "@/components/sections/home";
import { HomeUniqueLabs } from "@/components/sections/unique-labs";
import { JsonLd } from "@/components/seo/json-ld";
import { getCvLink } from "@/lib/cv";
import { buildHomeJsonLd } from "@/lib/json-ld";

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <Hero cvLink={getCvLink()} />
      <HomeAbout />
      <HomeResearch />
      <HomeUniqueLabs />
      <HomeTools />
      <HomeWriting />
      <HomeContact />
    </>
  );
}
