import type { ComponentType, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n, useT } from "@/i18n";

/*
 * Sections communes aux pages des logiciels (RÉACTALIS, ANOVALIS, PROTOCALIS), sur le modèle de la page CELLAR.
 * Chaque page fournit ses textes, ses icônes et sa couleur ; la mise en page reste identique.
 */

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;
type Item = { title: string; text: string };

const base = import.meta.env.BASE_URL;

/** Le constat : un titre à gauche, trois difficultés à droite. */
export function ProblemSection({ title, lead, items, icons }: { title: string; lead: string; items: Item[]; icons: Icon[] }) {
  return (
    <section className="wrap grid gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className="text-3xl font-semibold leading-tight md:text-[2.4rem]">{title}</h2>
        <p className="lead mt-5">{lead}</p>
      </div>
      <ul data-stagger className="space-y-8">
        {items.map((p, i) => {
          const I = icons[i]!;
          return (
            <li key={p.title} className="flex gap-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-alert/10 text-alert">
                <I className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 leading-relaxed text-slate">{p.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Le parcours en cinq étapes, sur bandeau bleu nuit, dans la couleur du logiciel. */
export function FlowSection({ title, lead, steps, icons, glow }: { title: string; lead: string; steps: Item[]; icons: Icon[]; glow: string }) {
  return (
    <section className="bg-night py-20 text-white md:py-24">
      <div className="wrap">
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white md:text-[2.4rem]">{title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-white/65">{lead}</p>
        <ol data-stagger className="mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
          {steps.map((l, i) => {
            const I = icons[i]!;
            return (
              <li key={l.title} className="relative">
                {i < steps.length - 1 && (
                  <span
                    className="absolute left-14 right-0 top-6 hidden h-px md:block"
                    style={{ background: `color-mix(in srgb, ${glow} 40%, transparent)` }}
                    aria-hidden="true"
                  />
                )}
                <span
                  className="relative flex h-12 w-12 items-center justify-center rounded-full border bg-night-2"
                  style={{ borderColor: `color-mix(in srgb, ${glow} 50%, transparent)`, color: glow }}
                >
                  <I className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{l.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{l.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Les atouts en cartes, puis le tableau comparatif. */
export function FeaturesSection({
  title,
  features,
  icons,
  accent,
  compare,
}: {
  title: string;
  features: Item[];
  icons: Icon[];
  accent: string;
  compare: { caption: string; need: string; old: string; name: string; rows: string[] };
}) {
  const t = useT();
  return (
    <section className="border-t border-line bg-mist py-20 md:py-24">
      <div className="wrap">
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight md:text-[2.4rem]">{title}</h2>
        <div data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const I = icons[i]!;
            return (
              <div key={f.title} className="lift group rounded-2xl border border-line bg-surface p-7">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-500 group-hover:rotate-12"
                  style={{ background: `color-mix(in srgb, ${accent} 12%, transparent)`, color: accent }}
                >
                  <I className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{f.text}</p>
              </div>
            );
          })}
        </div>

        <div data-reveal className="mt-16 overflow-hidden rounded-2xl border border-line bg-surface">
          <table className="w-full text-left">
            <caption className="sr-only">{compare.caption}</caption>
            <thead className="bg-mist text-sm">
              <tr>
                <th scope="col" className="px-4 py-4 font-semibold sm:px-6">{compare.need}</th>
                <th scope="col" className="w-20 px-2 py-4 text-center text-xs font-semibold text-slate sm:w-28 sm:px-4 sm:text-sm md:w-40">
                  {compare.old}
                </th>
                <th scope="col" className="w-20 px-2 py-4 text-center text-xs font-semibold sm:w-28 sm:px-4 sm:text-sm md:w-40" style={{ color: accent }}>
                  {compare.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((row) => (
                <tr key={row} className="border-t border-line">
                  <th scope="row" className="px-4 py-4 font-normal sm:px-6">{row}</th>
                  <td className="px-4 py-4 text-center">
                    <X className="mx-auto h-5 w-5 text-slate/50" aria-label={t.cellar.no} />
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Check className="mx-auto h-5 w-5 text-teal" aria-label={t.cellar.yes} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** L'écran de démarrage animé du logiciel, affiché dans un cadre. La langue du site est transmise à l'animation. */
export function LoaderSection({ file, title, lead, hint, frameTitle }: { file: string; title: string; lead: string; hint: string; frameTitle: string }) {
  const { lang } = useI18n();
  return (
    <section className="py-20 md:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-semibold leading-tight md:text-[2.4rem]">{title}</h2>
          <p className="lead mt-5">{lead}</p>
          <p className="mt-4 text-sm text-slate">{hint}</p>
        </div>
        <div data-reveal className="overflow-hidden rounded-2xl bg-night shadow-[0_30px_60px_-30px_rgba(16,36,58,.55)]">
          <iframe
            key={lang}
            src={`${base}${file}?lang=${lang}`}
            title={frameTitle}
            className="block aspect-[4/3] w-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export type RoadmapState = "done" | "current" | "next";

/** La feuille de route, comme sur la page CELLAR. */
export function RoadmapSection({
  title,
  lead,
  cta,
  steps,
  states,
}: {
  title: string;
  lead: string;
  cta: string;
  steps: string[];
  states: RoadmapState[];
}) {
  const t = useT();
  return (
    <section className="wrap grid gap-12 border-t border-line py-20 md:py-24 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className="text-3xl font-semibold leading-tight md:text-[2.4rem]">{title}</h2>
        <p className="lead mt-5">{lead}</p>
        <Link to="/contact" className="btn-primary glow-btn mt-8 rounded-full">
          {cta}
        </Link>
      </div>
      <ol data-stagger className="border-l-2 border-line pl-8">
        {steps.map((title, i) => {
          const state = states[i] ?? "next";
          return (
            <li key={title} className={cn("relative", i < steps.length - 1 && "pb-9")}>
              <span
                className={cn(
                  "absolute -left-[2.6rem] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2",
                  state === "done" && "border-teal bg-teal text-white",
                  state === "current" && "border-alert bg-surface shadow-[0_0_0_6px_rgba(224,138,46,.15)]",
                  state === "next" && "border-line bg-surface",
                )}
              >
                {state === "done" && <Check className="h-3 w-3" strokeWidth={3} />}
                {state === "current" && <span className="h-2 w-2 animate-pulse rounded-full bg-alert" />}
              </span>
              <p className={cn("font-display text-xl font-semibold", state === "next" && "text-slate")}>{title}</p>
              <p className="mt-1 text-sm text-slate">{t.cellar.roadmapState[state]}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Une pastille flottante du héros (valeur en police de données, libellé dessous). */
export function HeroChip({ value, label, color, className }: { value: ReactNode; label: string; color: string; className?: string }) {
  return (
    <div className={cn("glass-dark rounded-2xl border border-white/10 px-4 py-3", className)}>
      <p className="font-mono text-lg font-medium" style={{ color }}>
        {value}
      </p>
      <p className="text-xs text-white/60">{label}</p>
    </div>
  );
}
