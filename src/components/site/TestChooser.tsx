import { useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

/*
 * Démonstration ANOVALIS : une version simplifiée de l'arbre de décision qui mène au test statistique.
 * Type de mesure × nombre de groupes × appariement × normalité → test, comparaisons deux à deux éventuelles
 * et une ligne prête pour la section Méthodes.
 */

type TestKey = "welch" | "pairedT" | "mannWhitney" | "wilcoxon" | "anova" | "rmAnova" | "kruskal" | "friedman" | "chi2" | "mcnemar" | "cochran";
type PosthocKey = "anova" | "rmAnova" | "kruskal" | "friedman" | "chi2" | "cochran";

function choose(numeric: boolean, many: boolean, paired: boolean, normal: boolean): { test: TestKey; posthoc?: PosthocKey; fisher?: boolean } {
  if (numeric) {
    if (!many) return paired ? { test: normal ? "pairedT" : "wilcoxon" } : { test: normal ? "welch" : "mannWhitney" };
    if (paired) return normal ? { test: "rmAnova", posthoc: "rmAnova" } : { test: "friedman", posthoc: "friedman" };
    return normal ? { test: "anova", posthoc: "anova" } : { test: "kruskal", posthoc: "kruskal" };
  }
  if (paired) return many ? { test: "cochran", posthoc: "cochran" } : { test: "mcnemar" };
  return many ? { test: "chi2", posthoc: "chi2", fisher: true } : { test: "chi2", fisher: true };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function Choice({ label, options, value, onChange, hint }: { label: string; options: string[]; value: number; onChange: (v: number) => void; hint?: string }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === i}
            onClick={() => onChange(i)}
            className={cn(
              "rounded-full border px-4 py-2 text-left text-sm transition-colors",
              value === i
                ? "border-[var(--color-anovalis)] bg-[color-mix(in_srgb,var(--color-anovalis)_12%,transparent)] font-semibold text-[var(--color-anovalis)]"
                : "border-line text-slate hover:border-[var(--color-anovalis)] hover:text-ink",
            )}
          >
            {o}
          </button>
        ))}
      </div>
      {hint && <p className="mt-2 text-xs text-slate">{hint}</p>}
    </fieldset>
  );
}

export function TestChooser() {
  const t = useT();
  const d = t.anovalis.demo;
  const [q1, setQ1] = useState(0);
  const [q2, setQ2] = useState(1);
  const [q3, setQ3] = useState(0);
  const [q4, setQ4] = useState(0);

  const numeric = q1 === 0;
  const r = choose(numeric, q2 === 1, q3 === 1, q4 === 0);
  const test = d.tests[r.test];
  const posthoc = r.posthoc ? d.posthocs[r.posthoc] : undefined;
  const methods = (posthoc ? d.methodsPosthocTpl : d.methodsTpl).replace("{test}", test).replace("{posthoc}", posthoc ?? "");

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_60px_-34px_rgba(16,36,58,.45)]">
      <figcaption className="flex items-center gap-2 border-b border-line bg-mist px-5 py-3 text-sm font-medium">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--color-anovalis)" }} aria-hidden="true" />
        {d.caption}
      </figcaption>
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6 p-6 md:p-8">
          <Choice label={d.q1} options={d.q1a} value={q1} onChange={setQ1} />
          <Choice label={d.q2} options={d.q2a} value={q2} onChange={setQ2} />
          <Choice label={d.q3} options={d.q3a} value={q3} onChange={setQ3} />
          {numeric && <Choice label={d.q4} options={d.q4a} value={q4} onChange={setQ4} hint={d.q4hint} />}
        </div>

        <div className="relative overflow-hidden bg-night p-6 text-white md:p-8" aria-live="polite">
          <div
            className="pointer-events-none absolute -right-16 -top-20 h-60 w-60 rounded-full blur-3xl"
            style={{ background: "rgba(108,79,193,.45)" }}
            aria-hidden="true"
          />
          <p className="relative flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--color-anovalis-glow)" }}>
            <Sparkles className="h-4 w-4" />
            {d.result}
          </p>
          <p key={test} className="page-in relative mt-3 font-display text-3xl font-semibold leading-tight text-white">
            {cap(test)}
          </p>
          {r.fisher && <p className="relative mt-2 text-sm text-white/60">{cap(d.tests.fisher)}</p>}

          {posthoc && (
            <div className="relative mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{d.posthoc}</p>
              <p className="mt-1 text-white/85">{cap(posthoc)}</p>
            </div>
          )}

          <div className="relative mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{d.methods}</p>
            <p className="mt-2 font-mono text-[13px] leading-relaxed text-white/85">{methods}</p>
          </div>
          <p className="relative mt-5 text-xs leading-relaxed text-white/50">{d.note}</p>
        </div>
      </div>
    </figure>
  );
}
