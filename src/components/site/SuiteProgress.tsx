import { Link } from "@tanstack/react-router";
import { suiteApps, type SuiteApp } from "@/data/apps";
import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

/*
 * Avancement des logiciels CYTOVEX sur une échelle commune en cinq étapes :
 * idée, conception, prototype, tests en laboratoire, disponible.
 */

const STEPS = 5;

/** Icône du logiciel, ou pastille en pointillés pour ceux qui n'en ont pas encore. */
export function AppMark({ app, className }: { app: SuiteApp; className?: string }) {
  return app.icon ? (
    <img src={app.icon} alt="" className={cn("shrink-0 rounded-[22%]", className)} />
  ) : (
    <span
      className={cn("flex shrink-0 items-center justify-center rounded-[22%] border-2 border-dashed font-display font-bold", className)}
      style={{ borderColor: app.color, color: app.color }}
      aria-hidden="true"
    >
      {app.name[0]}
    </span>
  );
}

/** Frise d'avancement : étapes franchies pleines, étape actuelle qui pulse, étapes suivantes vides. */
export function ProgressTrack({ app, labels = true, className }: { app: SuiteApp; labels?: boolean; className?: string }) {
  const t = useT();
  const fill = (app.stage / (STEPS - 1)) * 100;
  return (
    <div className={className}>
      <div className="relative mx-[10%] h-5" role="img" aria-label={`${t.progress.stage} : ${t.progress.stages[app.stage]}`}>
        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
        <span
          className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full transition-[width] duration-1000"
          style={{ width: `${fill}%`, background: `linear-gradient(90deg, ${app.color}66, ${app.color})` }}
        />
        {Array.from({ length: STEPS }, (_, i) => (
          <span
            key={i}
            className={cn(
              "absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2",
              i > app.stage && "border-line bg-surface",
            )}
            style={{
              left: `${(i / (STEPS - 1)) * 100}%`,
              ...(i <= app.stage ? { borderColor: app.color, background: i < app.stage ? app.color : "var(--color-surface)" } : {}),
              ...(i === app.stage ? { boxShadow: `0 0 0 5px color-mix(in srgb, ${app.color} 22%, transparent)` } : {}),
            }}
          >
            {i === app.stage && <span className="absolute inset-[2px] animate-pulse rounded-full" style={{ background: app.color }} />}
          </span>
        ))}
      </div>
      {labels && (
        <ol className="mt-2 hidden grid-cols-5 text-center text-xs leading-tight sm:grid" aria-hidden="true">
          {t.progress.stages.map((s, i) => (
            <li key={s} className={cn(i === app.stage ? "font-semibold text-ink" : "text-slate", i > app.stage && "opacity-70")}>
              {s}
            </li>
          ))}
        </ol>
      )}
      {labels && (
        <p className="mt-2 text-center text-xs text-slate sm:hidden" aria-hidden="true">
          {t.progress.stage} : <b className="text-ink">{t.progress.stages[app.stage]}</b>
        </p>
      )}
    </div>
  );
}

/** Tableau d'avancement de toute la suite (accueil). */
export function ProgressBoard() {
  const t = useT();
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <p className="sr-only">{t.progress.caption}</p>
      <div className="hidden grid-cols-[15rem_1fr] border-b border-line bg-mist px-6 py-3 md:grid">
        <span />
        <ol className="mx-[2%] grid grid-cols-5 text-center text-xs font-semibold leading-tight text-slate">
          {t.progress.stages.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
      <ul data-stagger className="divide-y divide-line">
        {suiteApps.map((app) => {
          const row = (
            <>
              <span className="flex items-center gap-3">
                <AppMark app={app} className="h-11 w-11 text-lg" />
                <span className="min-w-0">
                  <span className="block font-display font-bold tracking-[0.05em]">{app.name}</span>
                  <span className="block truncate text-xs" style={{ color: app.accent }}>
                    {t.apps[app.id].domain}
                  </span>
                </span>
              </span>
              <div className="md:px-[2%]">
                <ProgressTrack app={app} labels={false} />
                <p className="mt-1.5 text-xs text-slate md:hidden">
                  {t.progress.stage} : <b className="text-ink">{t.progress.stages[app.stage]}</b>
                </p>
              </div>
            </>
          );
          return (
            <li key={app.id}>
              {app.page ? (
                <Link to={app.page} className="group grid gap-3 px-6 py-4 transition-colors hover:bg-mist md:grid-cols-[15rem_1fr] md:items-center">
                  {row}
                </Link>
              ) : (
                <div className="grid gap-3 px-6 py-4 md:grid-cols-[15rem_1fr] md:items-center">{row}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
