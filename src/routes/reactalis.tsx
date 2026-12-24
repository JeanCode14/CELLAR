import { createFileRoute } from "@tanstack/react-router";
import {
  AlarmClock,
  ArrowLeftRight,
  BellRing,
  Boxes,
  CalendarClock,
  FlaskConical,
  HardDrive,
  History,
  ListOrdered,
  MapPin,
  PackageX,
  ScanBarcode,
  Search,
  ShieldAlert,
  ShoppingCart,
  Tag,
  TriangleAlert,
} from "lucide-react";
import symbol from "@/assets/reactalis_symbol.svg";
import { FeaturesSection, FlowSection, HeroChip, LoaderSection, ProblemSection, RoadmapSection } from "@/components/site/AppSections";
import { NetworkField } from "@/components/site/NetworkField";
import { StockDemo } from "@/components/site/StockDemo";
import { useT } from "@/i18n";

export const Route = createFileRoute("/reactalis")({
  component: Reactalis,
});

const GLOW = "#7fe0d3";
const ACCENT = "var(--color-reactalis)";

function Reactalis() {
  const t = useT();
  const r = t.reactalis;
  return (
    <>
      {/* Héros, aux couleurs de RÉACTALIS */}
      <section data-hero className="relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,#16484f_0%,#12304a_55%,#0d1c31_100%)]">
        <NetworkField density={0.9} />
        <div className="wrap relative grid items-center gap-8 pb-12 pt-28 md:pb-20 md:pt-36 lg:grid-cols-[1fr_1fr]">
          <div className="hero-in">
            <p className="text-sm font-semibold" style={{ color: GLOW }}>{r.kicker}</p>
            <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.06] text-white md:text-[3.5rem]">
              {r.title1}
              <span className="bg-gradient-to-r from-[#e0fbf6] via-[#7fe0d3] to-[#e0fbf6] bg-[length:220%_auto] bg-clip-text text-transparent [animation:sheen_6s_linear_infinite]">
                {r.titleAccent}
              </span>
              {r.title2}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{r.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="btn-primary glow-btn rounded-full"
                onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}
              >
                {r.seeDemo}
              </button>
              <span className="rounded-full border border-alert/60 px-3 py-1 text-xs font-semibold text-alert">{t.status.prototype}</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[460px] animate-in fade-in zoom-in-95 duration-1000">
            <div className="pointer-events-none absolute inset-[12%] rounded-full bg-teal/25 blur-3xl" aria-hidden="true" />
            <img src={symbol} alt={r.symbolAlt} className="float relative w-full p-6" />
            <HeroChip
              value={t.reactalis.demo.inDays.replace("{n}", "12")}
              label={r.chipExpiry}
              color={GLOW}
              className="float absolute left-0 top-[14%] hidden [animation-delay:-2s] sm:block"
            />
            <HeroChip value="L1 · L2" label={r.chipZone} color={GLOW} className="float absolute bottom-[14%] right-0 hidden [animation-delay:-4s] sm:block" />
            <div className="mt-2 flex justify-center gap-3 sm:hidden">
              <HeroChip value={t.reactalis.demo.inDays.replace("{n}", "12")} label={r.chipExpiry} color={GLOW} className="rounded-xl px-3 py-2" />
              <HeroChip value="L1 · L2" label={r.chipZone} color={GLOW} className="rounded-xl px-3 py-2" />
            </div>
          </div>
        </div>
      </section>

      <ProblemSection title={r.problemTitle} lead={r.problemLead} items={r.problems} icons={[PackageX, CalendarClock, Search]} />

      <FlowSection title={r.flowTitle} lead={r.flowLead} steps={r.flow} icons={[FlaskConical, Tag, MapPin, ArrowLeftRight, BellRing]} glow={GLOW} />

      {/* Démonstration */}
      <section id="demo" className="wrap scroll-mt-16 py-20 md:py-24">
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight md:text-[2.4rem]">{r.demoTitle}</h2>
        <p className="lead mt-4 max-w-2xl">{r.demoLead}</p>
        <div data-reveal className="mt-12">
          <StockDemo />
        </div>
      </section>

      <FeaturesSection
        title={r.featuresTitle}
        features={r.features}
        icons={[ListOrdered, TriangleAlert, AlarmClock, Boxes, History, HardDrive, ScanBarcode, ShoppingCart, ShieldAlert]}
        accent={ACCENT}
        compare={{ caption: r.compareCaption, need: r.compareNeed, old: r.compareOld, name: "RÉACTALIS", rows: r.compareRows }}
      />

      <LoaderSection file="reactalis-loader.html" title={r.loaderTitle} lead={r.loaderLead} hint={r.loaderHint} frameTitle={r.loaderFrame} />

      <RoadmapSection title={r.roadmapTitle} lead={r.roadmapLead} cta={r.roadmapCta} steps={r.roadmap} states={["done", "current", "next", "next"]} />
    </>
  );
}
