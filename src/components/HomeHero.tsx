// Hero工廠 H03 Kinetic Statement — one giant word or phrase per slide.
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";

// Sticky header 80px (mobile) / 104px (md+). Phone: header+120 · tablet portrait: 70svh · laptop: next section peeks 64px.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-200px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-168px)))]";

type Cta = { to: string; label: string };

function Statement({ eyebrow, word, line, main = false, primary, secondary, index }: {
  eyebrow: string; word: ReactNode; line: string; main?: boolean; primary: Cta; secondary?: Cta; index: string;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="container-site flex h-full flex-col justify-center pb-14 pt-8">
      <div data-hero-in className="mb-4 flex items-center gap-4 md:mb-6">
        <span className="font-heading text-sm text-secondary md:text-base">{index}</span>
        <span className="h-px w-10 bg-secondary md:w-16" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/85 md:text-sm">{eyebrow}</span>
      </div>
      <H data-hero-title className="font-heading text-[clamp(48px,min(12.5vw,18svh),176px)] leading-[0.92] tracking-[-0.02em] text-primary-foreground">
        {word}
      </H>
      <div className="mt-6 flex flex-col gap-6 md:mt-9 md:flex-row md:items-end md:justify-between md:gap-10">
        <p data-hero-in className="max-w-xl text-base font-semibold leading-snug text-primary-foreground md:text-xl">{line}</p>
        <div data-hero-in className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="rounded-sm uppercase tracking-wide"><Link to={primary.to}>{primary.label}</Link></Button>
          {secondary && (
            <Button asChild size="lg" variant="outline" className="rounded-sm border-primary-foreground/70 bg-transparent uppercase tracking-wide text-primary-foreground hover:bg-primary-foreground hover:text-primary max-sm:hidden">
              <Link to={secondary.to}>{secondary.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

const Accent = ({ children }: { children: string }) => <em className="not-italic text-secondary">{children}</em>;

const SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "dots", reveal: "fade", textFx: "chars",
    content: (
      <Statement main index="01" eyebrow="NHP manufacturing · Richmond, BC"
        word={<>Built beyond<br />the <Accent>baseline.</Accent></>}
        line="A Health Canada Site Licence is the starting point. Our SOPs, testing and documentation take it further — every batch."
        primary={{ to: "/contact-us?inquiry=new-product#contact-form", label: "Start a New Product" }}
        secondary={{ to: "/contact-us?inquiry=existing-product#contact-form", label: "Request a Product Assessment" }} />
    ),
  },
  {
    kind: "photo", src: "/images/hero-services.jpg", alt: "Capsules moving through an encapsulation line", reveal: "shutters", textFx: "blur",
    content: (
      <Statement index="02" eyebrow="Raw material identity"
        word={<Accent>Verified.</Accent>}
        line="Incoming materials are identity-tested before they are released for manufacturing."
        primary={{ to: "/our-services", label: "Our Services" }} />
    ),
  },
  {
    kind: "photo", src: "/images/hero-about.jpg", alt: "Quality team working on a nutraceutical production line", reveal: "circle", textFx: "words",
    content: (
      <Statement index="03" eyebrow="Blend uniformity · Stability"
        word={<>Tested, <Accent>not assumed.</Accent></>}
        line="Blend-uniformity verification and structured stability programs support every label claim."
        primary={{ to: "/contact-us?inquiry=existing-product#contact-form", label: "Request a Product Assessment" }}
        secondary={{ to: "/our-services", label: "Our Services" }} />
    ),
  },
  {
    kind: "photo", src: "/images/about-1.jpg", alt: "NuEra Nutraceuticals facility at 12031 No. 5 Road, Richmond", reveal: "diagonal", textFx: "lines",
    content: (
      <Statement index="04" eyebrow="For brand owners"
        word={<>Every <Accent>batch.</Accent></>}
        line="Audit-ready records and consistent production that protect your brand before it hits the shelf."
        primary={{ to: "/contact-us?inquiry=new-product#contact-form", label: "Start a New Product" }}
        secondary={{ to: "/about-us", label: "About NuEra" }} />
    ),
  },
];

export function HomeHero() {
  return (
    <HeroStage
      slides={SLIDES}
      className={`bg-primary ${HERO_H}`}
      overlay="linear-gradient(90deg, hsla(152,55%,8%,.85) 0%, hsla(152,50%,10%,.62) 60%, hsla(152,45%,12%,.5) 100%)"
      designedBg="radial-gradient(110% 95% at 80% 40%, #0c5b34 0%, #03401f 55%, #022a15 100%)"
      canvasColor="#93b952"
      accent="#93b952"
    />
  );
}
