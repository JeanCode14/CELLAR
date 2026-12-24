import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator,
  CalendarSync,
  Copy,
  Dna,
  FileText,
  FlaskConical,
  Grid3x3,
  Image,
  LayoutTemplate,
  Link2,
  ListChecks,
  Rat,
  TabletSmartphone,
  Users,
  Workflow,
} from "lucide-react";
import symbol from "@/assets/protocalis_symbol.svg";
import { FeaturesSection, FlowSection, HeroChip, LoaderSection, ProblemSection, RoadmapSection } from "@/components/site/AppSections";
import { NetworkField } from "@/components/site/NetworkField";
import { ProtocolDemo } from "@/components/site/ProtocolDemo";
import { useT } from "@/i18n";

export const Route = createFileRoute("/protocalis")({
  component: Protocalis,
});

const GLOW = "#f5a3b5";
const ACCENT = "var(--color-protocalis)";

function Protocalis() {
  const t = useT();
  const a = t.protocalis;
  const days = [0, 1, 3].map((n) => a.demo.day.replace("{n}", String(n))).join(" · ");
  return (
    <>
      {/* Héros, aux couleurs de PROTOCALIS */}
      <section data-hero className="relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,#4a2745_0%,#1b2a48_55%,#0d1c31_100%)]">
        <NetworkField density={0.9} tone="coral" />
        <div className="wrap relative grid items-center gap-8 pb-12 pt-28 md:pb-20 md:pt-36 lg:grid-cols-[1fr_1fr]">
          <div className="hero-in">
            <p className="text-sm font-semibold" style={{ color: GLOW }}>{a.kicker}</p>
            <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.06] text-white md:text-[3.5rem]">
              {a.title1}
              <span className="bg-gradient-to-r from-[#ffe9ee] via-[#f07892] to-[#ffe9ee] bg-[length:220%_auto] bg-clip-text text-transparent [animation:sheen_6s_linear_infinite]">
                {a.titleAccent}
              </span>
              {a.title2}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{a.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="btn-primary glow-btn rounded-full"
                onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}
              >
                {a.seeDemo}
              </button>
              <span className="rounded-full border border-white/25 px-3 py-1 text-xs font-semibold text-white/75">{t.status.prototype}</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[460px] animate-in fade-in zoom-in-95 duration-1000">
            <div className="pointer-events-none absolute inset-[12%] rounded-full blur-3xl" style={{ background: "rgba(224,96,126,.28)" }} aria-hidden="true" />
            <img src={symbol} alt={a.symbolAlt} className="float relative w-full p-12" />
            <HeroChip value={days} label={a.chipDay} color={GLOW} className="float absolute left-0 top-[14%] hidden [animation-delay:-2s] sm:block" />
            <HeroChip value={a.chipPlate} label={a.chipPlateLabel} color={GLOW} className="float absolute bottom-[14%] right-0 hidden [animation-delay:-4s] sm:block" />
            <div className="mt-2 flex justify-center gap-3 sm:hidden">
              <HeroChip value={days} label={a.chipDay} color={GLOW} className="rounded-xl px-3 py-2" />
              <HeroChip value={a.chipPlate} label={a.chipPlateLabel} color={GLOW} className="rounded-xl px-3 py-2" />
            </div>
          </div>
        </div>
      </section>

      <ProblemSection title={a.problemTitle} lead={a.problemLead} items={a.problems} icons={[CalendarSync, Copy, Calculator]} />

      <FlowSection title={a.flowTitle} lead={a.flowLead} steps={a.flow} icons={[LayoutTemplate, ListChecks, Workflow, FlaskConical, Image]} glow={GLOW} />

      {/* Démonstration */}
      <section id="demo" className="wrap scroll-mt-16 py-20 md:py-24">
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight md:text-[2.4rem]">{a.demoTitle}</h2>
        <p className="lead mt-4 max-w-2xl">{a.demoLead}</p>
        <div data-reveal className="mt-12">
          <ProtocolDemo />
        </div>
      </section>

      <FeaturesSection
        title={a.featuresTitle}
        features={a.features}
        icons={[Workflow, FileText, Grid3x3, Calculator, Rat, TabletSmartphone, Dna, Users, Link2]}
        accent={ACCENT}
        compare={{ caption: a.compareCaption, need: a.compareNeed, old: a.compareOld, name: "PROTOCALIS", rows: a.compareRows }}
      />

      <LoaderSection file="protocalis-loader.html" title={a.loaderTitle} lead={a.loaderLead} hint={a.loaderHint} frameTitle={a.loaderFrame} />

      <RoadmapSection title={a.roadmapTitle} lead={a.roadmapLead} cta={a.roadmapCta} steps={a.roadmap} states={["done", "current", "next", "next"]} />
    </>
  );
}
