import { Fragment, useState } from "react";
import { ChevronRight, Dna, Minus, Plus, Syringe, TestTubeDiagonal, Thermometer, Waves } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

/*
 * Démonstration PROTOCALIS : cinq étapes, une valeur réglable par étape.
 * La durée d'incubation décale les jours suivants, et le protocole se réécrit à chaque réglage.
 */

const STEPS = [
  { icon: TestTubeDiagonal, start: 50000, min: 10000, max: 100000, by: 10000 },
  { icon: Syringe, start: 20, min: 5, max: 100, by: 5 },
  { icon: Thermometer, start: 48, min: 24, max: 96, by: 24 },
  { icon: Waves, start: 350, min: 200, max: 600, by: 50 },
  { icon: Dna, start: 40, min: 30, max: 45, by: 1 },
];
const INCUBATION = 2;

export function ProtocolDemo() {
  const { t, lang } = useI18n();
  const d = t.protocalis.demo;
  const [values, setValues] = useState(STEPS.map((s) => s.start));
  const [active, setActive] = useState(INCUBATION);

  const end = 1 + values[INCUBATION]! / 24;
  const days = [0, 1, 1, end, end];
  const dayName = (n: number) => d.day.replace("{n}", String(n));
  const num = (n: number) => n.toLocaleString(lang);
  const range = STEPS[active]!;
  const change = (by: number) => setValues(values.map((v, i) => (i === active ? Math.min(range.max, Math.max(range.min, v + by)) : v)));
  const roundBtn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-[var(--color-protocalis)] hover:text-[var(--color-protocalis)] disabled:opacity-35";

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_60px_-34px_rgba(16,36,58,.45)]">
      <figcaption className="flex items-center gap-2 border-b border-line bg-mist px-5 py-3 text-sm font-medium">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--color-protocalis)" }} aria-hidden="true" />
        {d.caption}
      </figcaption>

      <div className="flex flex-col gap-2 p-5 md:flex-row md:items-stretch md:p-8">
        {STEPS.map((s, i) => (
          <Fragment key={i}>
            {i > 0 && <ChevronRight className="hidden h-5 w-5 shrink-0 self-center text-slate/50 md:block" aria-hidden="true" />}
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "flex min-w-0 flex-1 items-center gap-3 rounded-xl border p-3 text-left transition-colors md:flex-col md:justify-start md:gap-2 md:p-4 md:text-center",
                i === active
                  ? "border-[var(--color-protocalis)] bg-[color-mix(in_srgb,var(--color-protocalis)_9%,transparent)]"
                  : "border-line hover:border-[var(--color-protocalis)]",
              )}
            >
              <span className="w-16 shrink-0 font-mono text-xs font-medium text-[var(--color-protocalis)] md:w-auto">{dayName(days[i]!)}</span>
              <s.icon className="h-6 w-6 shrink-0 text-science" strokeWidth={1.8} aria-hidden="true" />
              <span className="min-w-0 flex-1 text-sm font-semibold md:flex-none">{d.steps[i]!.name}</span>
              <span className="font-mono text-xs text-slate">{num(values[i]!)}</span>
            </button>
          </Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_1.6fr]">
        <div className="border-t border-line p-6 md:p-8">
          <h3 className="text-xl font-semibold">{d.steps[active]!.name}</h3>
          <p id="protocol-param" className="mt-1 text-sm text-slate">{d.steps[active]!.param}</p>
          <div className="mt-5 flex items-center gap-4" role="group" aria-labelledby="protocol-param">
            <button type="button" className={roundBtn} aria-label={d.less} disabled={values[active]! <= range.min} onClick={() => change(-range.by)}>
              <Minus className="h-4 w-4" />
            </button>
            <output className="min-w-24 text-center font-mono text-2xl font-medium">{num(values[active]!)}</output>
            <button type="button" className={roundBtn} aria-label={d.more} disabled={values[active]! >= range.max} onClick={() => change(range.by)}>
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="bg-night p-6 text-white md:p-8" aria-live="polite">
          <p className="text-sm font-semibold" style={{ color: "var(--color-protocalis-glow)" }}>{d.protocol}</p>
          <ol className="mt-4 space-y-2.5">
            {d.steps.map((s, i) => (
              <li key={i} className={cn("grid grid-cols-[4.5rem_1fr] gap-2 text-[15px] leading-relaxed", i === active ? "text-white" : "text-white/65")}>
                <span className="pt-0.5 font-mono text-xs leading-6 text-white/50">{dayName(days[i]!)}</span>
                <span>{s.text.replace("{n}", num(values[i]!))}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  );
}
