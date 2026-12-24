import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookX, Compass, Palette, Quote, SunMoon, Layers, Lightbulb, Lock, Microscope, Ruler, ShieldCheck, Sparkles } from "lucide-react";
import { NetworkField } from "@/components/site/NetworkField";
import symbol from "@/assets/cytovex_symbol.svg";
import cellarIcon from "@/assets/cellar_icon.svg";
import { cn } from "@/lib/utils";
import { suiteApps } from "@/data/apps";
import { AppMark } from "@/components/site/SuiteProgress";
import { useT } from "@/i18n";

export const Route = createFileRoute("/vision")({
  component: Vision,
});

const RULE_ICONS = [Layers, Palette, SunMoon, Compass];

const VALUE_ICONS = [Microscope, ShieldCheck, Ruler, Lightbulb, Lock];

const JOURNEY_META = [
  { icon: BookX, state: "past" },
  { icon: Sparkles, state: "now" },
  { icon: Layers, state: "next" },
] as const;

function Vision() {
  const t = useT();
  const tv = t.vision;
  const VALUES = tv.values.map((x, i) => ({ ...x, icon: VALUE_ICONS[i]! }));
  const JOURNEY = tv.journey.map((x, i) => ({ ...x, ...JOURNEY_META[i]! }));
  const [active, setActive] = useState(0);
  const v = VALUES[active]!;

  return (
    <>
      {/* En-tête : la promesse */}
      <section data-hero className="relative overflow-hidden bg-night">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-science/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-teal/15 blur-3xl" aria-hidden="true" />
        <NetworkField density={0.8} />
        <div className="wrap relative grid items-center gap-12 pb-16 pt-28 md:pb-28 md:pt-40 lg:grid-cols-[1.3fr_1fr]">
          <div className="hero-in">
            <p className="text-sm font-semibold text-teal">{tv.kicker}</p>
            <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.06] text-white md:text-[3.6rem]">
              {tv.title1}
              <span className="text-sheen">{tv.titleAccent}</span>
              {tv.title2}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              {tv.lead}
            </p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[13rem] sm:max-w-[22rem]" aria-hidden="true">
            <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-teal/30" />
            <div className="spin-rev absolute inset-10 rounded-full border border-science/30" />
            <div className="absolute inset-20 rounded-full bg-teal/20 blur-3xl" />
            <img src={symbol} alt="" className="float absolute inset-[22%] h-[56%] w-[56%] object-contain" />
          </div>
        </div>
      </section>

      {/* Mission et ambition */}
      <section className="wrap py-20 md:py-28">
        <div data-stagger className="grid gap-6 md:grid-cols-2">
          <article className="lift relative overflow-hidden rounded-2xl border border-line bg-surface p-8 md:p-10">
            <span className="absolute -right-6 -top-10 font-display text-[9rem] font-bold leading-none text-science/[0.07]" aria-hidden="true">
              M
            </span>
            <h2 className="relative text-sm font-semibold text-science">{tv.missionLabel}</h2>
            <p className="relative mt-4 font-display text-2xl font-medium leading-snug md:text-[1.85rem]">
              {tv.mission}
            </p>
          </article>
          <article className="lift relative overflow-hidden rounded-2xl border border-line bg-surface p-8 md:p-10">
            <span className="absolute -right-6 -top-10 font-display text-[9rem] font-bold leading-none text-teal/[0.09]" aria-hidden="true">
              V
            </span>
            <h2 className="relative text-sm font-semibold text-teal">{tv.ambitionLabel}</h2>
            <p className="relative mt-4 font-display text-2xl font-medium leading-snug md:text-[1.85rem]">
              {tv.ambition}
            </p>
          </article>
        </div>
      </section>

      {/* Parcours : hier, aujourd'hui, demain */}
      <section className="relative overflow-hidden bg-night py-20 md:py-28">
        <NetworkField density={0.5} />
        <div className="wrap relative">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white md:text-[2.6rem]">
            {tv.journeyTitle}
          </h2>
          <ol data-stagger className="relative mt-14 grid gap-6 md:grid-cols-3">
            <span className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-white/10 via-teal/60 to-science/40 md:block" aria-hidden="true" />
            {JOURNEY.map((j) => (
              <li
                key={j.when}
                className={cn(
                  "relative rounded-2xl border p-7 backdrop-blur-sm transition-transform duration-500 hover:-translate-y-1.5",
                  j.state === "now" ? "border-teal/50 bg-white/[0.07]" : "border-white/10 bg-white/[0.03]",
                )}
              >
                <p className={cn("text-sm font-semibold", j.state === "now" ? "text-teal" : "text-white/50")}>{j.when}</p>
                <span
                  className={cn(
                    "mt-4 flex h-12 w-12 items-center justify-center rounded-full border",
                    j.state === "now" ? "border-teal bg-teal/15 text-teal" : "border-white/20 bg-night text-white/60",
                  )}
                >
                  {j.state === "now" ? (
                    <img src={cellarIcon} alt="" className="h-9 w-9" />
                  ) : (
                    <j.icon className="h-5 w-5" />
                  )}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">{j.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Valeurs : sélecteur interactif */}
      <section className="wrap py-20 md:py-28">
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight md:text-[2.6rem]">{tv.valuesTitle}</h2>
        <div data-reveal className="mt-12 grid gap-6 lg:grid-cols-[22rem_1fr]">
          <div role="tablist" aria-label={tv.valuesLabel} className="flex flex-col gap-1">
            {VALUES.map((val, i) => {
              const on = i === active;
              return (
                <button
                  key={val.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="value-panel"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                  className={cn(
                    "group flex items-start gap-4 rounded-xl lg:items-center px-4 py-3.5 text-left transition-all duration-300",
                    on ? "bg-night text-white shadow-[0_18px_40px_-20px_rgba(16,36,58,.7)]" : "hover:bg-mist",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                      on ? "bg-teal/20 text-teal" : "bg-science/10 text-science",
                    )}
                  >
                    <val.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className={cn("block font-display text-lg font-semibold", on ? "text-white" : "text-ink")}>
                      {val.name}
                    </span>
                    <span className={cn("block text-sm", on ? "text-white/60" : "text-slate")}>{val.short}</span>
                    {on && (
                      <span className="animate-in fade-in slide-in-from-top-1 mt-3 block text-[15px] leading-relaxed text-white/85 duration-300 lg:hidden">
                        {val.text}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div
            id="value-panel"
            role="tabpanel"
            className="relative hidden min-h-[24rem] overflow-hidden rounded-3xl border border-white/10 bg-night text-white shadow-[0_40px_80px_-40px_rgba(16,36,58,.8)] lg:grid lg:grid-cols-[15rem_1fr]"
          >
            {/* Habillage : halos de couleur, réseau d'atomes, grille fine et icône géante en filigrane */}
            <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-science/45 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 right-10 h-80 w-80 rounded-full bg-teal/25 blur-3xl" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_70%_50%,#000_20%,transparent_75%)]"
              aria-hidden="true"
            />
            <NetworkField density={0.45} />
            <v.icon key={`ghost-${active}`} className="animate-in fade-in zoom-in-90 pointer-events-none absolute -bottom-10 -right-8 h-64 w-64 text-white/[.05] duration-700" strokeWidth={1} aria-hidden="true" />

            {/* Colonne de gauche : l'icône en orbite */}
            <div className="relative flex items-center justify-center border-r border-white/10 p-8">
              <div className="relative h-40 w-40">
                <span className="absolute inset-0 rounded-full border border-white/10" aria-hidden="true" />
                <span className="absolute inset-4 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-teal/40" aria-hidden="true">
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-teal shadow-[0_0_12px_#25b7a5]" />
                </span>
                <span className="absolute inset-9 animate-[spin_11s_linear_infinite_reverse] rounded-full border border-science/50" aria-hidden="true">
                  <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#8fc4ef]" />
                </span>
                <span
                  key={`ic-${active}`}
                  className="animate-in fade-in zoom-in-75 absolute inset-[3.25rem] flex items-center justify-center rounded-2xl bg-gradient-to-br from-teal to-science shadow-[0_12px_30px_-8px_rgba(37,183,165,.7)] duration-500"
                >
                  <v.icon className="h-8 w-8 text-white" strokeWidth={1.8} />
                </span>
              </div>
            </div>

            {/* Colonne de droite : le texte, la progression et la navigation */}
            <div className="relative flex flex-col justify-between gap-8 p-10 xl:p-12">
              <div key={active} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
                <p className="flex items-center gap-3 font-mono text-sm text-white/55">
                  <span className="text-teal">{String(active + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-white/25" aria-hidden="true" />
                  {String(VALUES.length).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">{v.name}</h3>
                <p className="mt-2 font-display text-lg text-teal">{v.short}</p>
                <p className="mt-5 max-w-xl border-l-2 border-teal/50 pl-5 text-lg leading-relaxed text-white/80">{v.text}</p>
              </div>

              <div className="flex items-center justify-between gap-6">
                <div className="flex flex-1 gap-2" aria-hidden="true">
                  {VALUES.map((val, i) => (
                    <button
                      key={val.name}
                      type="button"
                      tabIndex={-1}
                      onClick={() => setActive(i)}
                      className="group h-6 flex-1 py-2.5"
                      title={val.name}
                    >
                      <span className="block h-1 overflow-hidden rounded-full bg-white/15">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-science to-teal transition-all duration-500"
                          style={{ width: i < active ? "100%" : i === active ? "100%" : "0%", opacity: i === active ? 1 : 0.45 }}
                        />
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActive((active + VALUES.length - 1) % VALUES.length)}
                    aria-label={tv.prevValue}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-teal hover:text-teal"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive((active + 1) % VALUES.length)}
                    aria-label={tv.nextValue}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-teal text-night transition-transform hover:scale-105"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cohérence et ton */}
      <section className="border-t border-line bg-mist py-20 md:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          {/* Une seule identité : la famille de logiciels, puis les règles communes */}
          <div data-reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 md:p-10">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-science/10 blur-3xl" aria-hidden="true" />
            <h2 className="relative max-w-md text-3xl font-semibold leading-tight md:text-[2.2rem]">{tv.identityTitle}</h2>

            {/* La famille : CYTOVEX relié à chaque logiciel, avec sa couleur */}
            <div className="relative mt-8 rounded-2xl border border-white/10 bg-night p-5 md:p-6" aria-hidden="true">
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                <div className="absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-teal/20 blur-3xl" />
              </div>
              <div className="relative flex items-center gap-3 sm:gap-4 md:gap-6">
                <img src={symbol} alt="" className="h-11 w-11 shrink-0 sm:h-14 sm:w-14 md:h-16 md:w-16" />
                <span className="hidden h-px w-6 shrink-0 bg-gradient-to-r from-teal to-white/20 sm:block md:w-10" />
                <ul className="grid min-w-0 flex-1 grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-2">
                  {suiteApps.map((app, i) => (
                    <li key={app.id} className="flex flex-col items-center gap-2" style={{ animationDelay: `${i * 120}ms` }}>
                      <AppMark app={app} className="float h-8 w-8 text-xs sm:h-10 sm:w-10 sm:text-sm md:h-12 md:w-12" />
                      <span className="h-1.5 w-5 rounded-full sm:w-6" style={{ background: app.color }} />
                      <span className="hidden font-display text-[9px] font-semibold tracking-[0.06em] text-white/60 sm:block">{app.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ul data-stagger className="relative mt-6 divide-y divide-line">
              {tv.rules.map((r, i) => {
                const I = RULE_ICONS[i]!;
                return (
                  <li key={r} className="group flex items-center gap-4 py-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal transition-all duration-500 group-hover:-rotate-6 group-hover:bg-teal group-hover:text-white">
                      <I className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="flex-1 leading-relaxed text-ink/85">{r}</span>
                    <span className="font-mono text-xs text-slate/60">{String(i + 1).padStart(2, "0")}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Notre ton : chaque qualité et sa limite */}
          <div data-reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-night p-7 text-white md:p-10">
            <NetworkField density={0.35} />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-science/30 blur-3xl" aria-hidden="true" />
            <Quote className="pointer-events-none absolute right-6 top-6 h-24 w-24 text-white/[.06]" strokeWidth={1} aria-hidden="true" />
            <h2 className="relative max-w-sm text-3xl font-semibold leading-tight text-white md:text-[2.2rem]">{tv.toneTitle}</h2>
            <dl data-stagger className="relative mt-8 divide-y divide-white/10 border-y border-white/10">
              {tv.tone.map(([a, b], i) => (
                <div key={a} className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 py-5">
                  <span className="font-mono text-xs text-teal/80">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <dt className="font-display text-2xl font-semibold text-white transition-transform duration-500 group-hover:translate-x-1.5 md:text-[1.7rem]">
                      {a}
                    </dt>
                    <dd className="mt-1 flex items-center gap-3 text-white/65">
                      <span className="h-px w-6 shrink-0 bg-gradient-to-r from-teal to-transparent transition-all duration-500 group-hover:w-10" aria-hidden="true" />
                      {b}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="wrap py-20 md:py-24">
        <div data-reveal className="relative overflow-hidden rounded-2xl bg-night px-8 py-12 text-center md:py-16">
          <NetworkField density={0.6} />
          <p className="relative font-display text-lg font-medium text-teal">Science, engineered digitally.</p>
          <h2 className="relative mx-auto mt-3 max-w-2xl text-3xl font-semibold text-white md:text-4xl">
            {tv.ctaTitle}
          </h2>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary glow-btn rounded-full">
              {tv.ctaContact}
            </Link>
            <Link to="/solutions" className="btn-ghost-dark rounded-full">
              {tv.ctaSolutions}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
