import { useState } from "react";
import { ArrowUpFromLine, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

/*
 * Démonstration RÉACTALIS : un extrait du tableau de bord avec des données d'exemple.
 * Une sortie consomme une unité du lot qui périme le premier (règle « premier périmé, premier sorti »),
 * et le statut passe à « À commander » dès que le stock atteint le seuil d'alerte.
 */

type Lot = { lot: string; exp: number | null; qty: number };
type Item = { min: number; zone: string; lots: Lot[] };

const INITIAL: Item[] = [
  { min: 3, zone: "L1", lots: [{ lot: "TR2309A", exp: 12, qty: 2 }, { lot: "TR2311B", exp: 200, qty: 4 }] },
  { min: 6, zone: "L1", lots: [{ lot: "DM1188", exp: 80, qty: 7 }] },
  { min: 2, zone: "L2", lots: [{ lot: "SV4471", exp: 400, qty: 5 }] },
  { min: 10, zone: "L0", lots: [{ lot: "CN200-7", exp: null, qty: 8 }] },
];
const SOON = 30;

const clone = (items: Item[]) => items.map((i) => ({ ...i, lots: i.lots.map((l) => ({ ...l })) }));
const fefo = (a: Lot, b: Lot) => (a.exp ?? Infinity) - (b.exp ?? Infinity);
const total = (i: Item) => i.lots.reduce((s, l) => s + l.qty, 0);
const firstLot = (i: Item) => i.lots.filter((l) => l.qty > 0).sort(fefo)[0];
const status = (i: Item) => (total(i) <= 0 ? "out" : total(i) <= i.min ? "low" : "ok");

export function StockDemo() {
  const t = useT();
  const d = t.reactalis.demo;
  const [items, setItems] = useState<Item[]>(() => clone(INITIAL));
  const [log, setLog] = useState("");

  const lotsInStock = items.flatMap((i) => i.lots.filter((l) => l.qty > 0));
  const kpis = [
    { n: items.length, tone: "" },
    { n: lotsInStock.length, tone: "" },
    { n: items.filter((i) => status(i) !== "ok").length, tone: "wa" },
    { n: lotsInStock.filter((l) => l.exp !== null && l.exp <= SOON).length, tone: "wa" },
  ];

  function withdraw(idx: number) {
    const next = clone(items);
    const item = next[idx]!;
    const lot = firstLot(item);
    if (!lot) return;
    lot.qty -= 1;
    setItems(next);
    setLog(d.logged.replace("{unit}", d.units[idx]!).replace("{product}", d.products[idx]!).replace("{lot}", lot.lot));
  }

  function reset() {
    setItems(clone(INITIAL));
    setLog("");
  }

  const tag = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap";

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_60px_-34px_rgba(16,36,58,.45)]">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-mist px-5 py-3 text-sm">
        <span className="flex items-center gap-2 font-medium">
          <span className="h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
          {d.caption}
        </span>
        <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-slate hover:text-ink">
          <RotateCcw className="h-3.5 w-3.5" />
          {d.reset}
        </button>
      </figcaption>

      <div className="grid grid-cols-2 gap-3 p-5 md:grid-cols-4">
        {kpis.map((k, i) => (
          <div key={i} className="rounded-xl border border-line px-4 py-3">
            <p
              className={cn("font-display text-3xl font-bold leading-none tabular-nums", k.tone === "wa" && k.n > 0 && "text-alert")}
              style={k.tone === "" ? { color: "var(--color-reactalis)" } : undefined}
            >
              {k.n}
            </p>
            <p className="mt-1.5 text-xs text-slate">{d.kpis[i]}</p>
          </div>
        ))}
      </div>

      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-y border-line text-xs uppercase tracking-wide text-slate">
              <th scope="col" className="px-5 py-3 font-semibold">{d.product}</th>
              <th scope="col" className="px-3 py-3 font-semibold">{d.lot}</th>
              <th scope="col" className="px-3 py-3 font-semibold">{d.stock}</th>
              <th scope="col" className="px-3 py-3 font-semibold">{d.zone}</th>
              <th scope="col" className="px-3 py-3" aria-hidden="true" />
              <th scope="col" className="px-5 py-3"><span className="sr-only">{d.out}</span></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => {
              const lot = firstLot(item);
              const st = status(item);
              const tot = total(item);
              const pct = Math.min(100, (tot / Math.max(item.min * 2, tot, 1)) * 100);
              const soon = lot && lot.exp !== null && lot.exp <= SOON;
              return (
                <tr key={idx} className="border-b border-line last:border-0">
                  <td className="px-5 py-3.5 font-semibold">{d.products[idx]}</td>
                  <td className="px-3 py-3.5">
                    {lot ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[13px]">{lot.lot}</span>
                        <span className={cn(tag, soon ? "bg-alert/15 text-alert" : "bg-mist text-slate")}>
                          {lot.exp === null ? d.noExpiry : d.inDays.replace("{n}", String(lot.exp))}
                        </span>
                      </div>
                    ) : (
                      <span className="text-slate">—</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-3">
                      <b className="tabular-nums">{tot}</b>
                      <span className="h-1.5 w-16 overflow-hidden rounded-full bg-line" aria-hidden="true">
                        <span
                          className={cn("block h-full rounded-full transition-[width] duration-500", st === "ok" ? "bg-teal" : st === "low" ? "bg-alert" : "bg-error")}
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                      <span className="text-xs text-slate">{d.threshold.replace("{n}", String(item.min))}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="rounded-md bg-mist px-2 py-0.5 font-mono text-xs">{item.zone}</span>
                  </td>
                  <td className="px-3 py-3.5">
                    <span
                      className={cn(
                        tag,
                        st === "ok" && "bg-teal/15 text-[var(--color-reactalis)]",
                        st === "low" && "bg-alert/15 text-alert",
                        st === "out" && "bg-error/15 text-error",
                      )}
                    >
                      {st === "ok" ? d.inStock : st === "low" ? d.toOrder : d.outOfStock}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => withdraw(idx)}
                      disabled={!lot}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold transition-colors hover:border-teal hover:text-[var(--color-reactalis)] disabled:cursor-default disabled:opacity-40 disabled:hover:border-line disabled:hover:text-inherit"
                      aria-label={`${d.out} : ${d.products[idx]}`}
                    >
                      <ArrowUpFromLine className="h-3.5 w-3.5" />
                      {d.out}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="min-h-[3rem] border-t border-line px-5 py-3 text-sm text-slate" aria-live="polite">
        {log || d.hint}
      </p>
    </figure>
  );
}
