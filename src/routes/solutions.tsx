import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Compass, KeyRound, MoonStar, Palette } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { AppMark, ProgressTrack } from "@/components/site/SuiteProgress";
import { suiteApps } from "@/data/apps";
import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/solutions")({
  component: Solutions,
});

const COMMON_ICONS = [Compass, KeyRound, Palette, MoonStar];

function Solutions() {
  const t = useT();
  return (
    <>
      <PageHero kicker={t.solutions.kicker} title={t.solutions.title}>
        {t.solutions.lead}
      </PageHero>

      <section className="wrap py-16 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-tight md:text-[2.4rem]">{t.progress.title}</h2>
          <p className="lead mt-4">{t.progress.lead}</p>
        </div>
        <ul className="mt-12 space-y-6">
          {suiteApps.map((app) => {
            const a = t.apps[app.id];
            return (
              <li
                key={app.id}
                data-reveal
                className={cn(
                  "group relative overflow-hidden rounded-3xl border bg-surface p-6 md:p-9",
                  app.page ? "border-line" : "border-dashed border-ink/20",
                )}
              >
                <span
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-[.12] blur-3xl transition-opacity duration-700 group-hover:opacity-25"
                  style={{ background: app.color }}
                  aria-hidden="true"
                />
                <div className="relative grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
                  <div>
                    <div className="flex items-center gap-4">
                      <AppMark app={app} className="h-16 w-16 text-2xl transition-transform duration-700 group-hover:rotate-6 group-hover:scale-105 md:h-20 md:w-20" />
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-2xl font-bold tracking-[0.06em] md:text-3xl">{app.name}</h3>
                          <span
                            className="rounded-full border px-3 py-0.5 text-xs font-semibold"
                            style={{ borderColor: `color-mix(in srgb, ${app.color} 55%, transparent)`, color: app.accent }}
                          >
                            {t.status[app.status]}
                          </span>
                        </div>
                        <p className="mt-1 font-medium" style={{ color: app.accent }}>
                          {a.domain}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 max-w-xl leading-relaxed text-slate">{a.description}</p>
                    <ul className="mt-5 space-y-2">
                      {a.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[15px]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: app.color }} strokeWidth={2.5} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-6 rounded-2xl bg-mist p-5 md:p-6">
                    <ProgressTrack app={app} />
                    <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate">{t.progress.now}</dt>
                        <dd className="mt-1 leading-relaxed">{a.now}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate">{t.progress.next}</dt>
                        <dd className="mt-1 leading-relaxed">{a.next}</dd>
                      </div>
                    </dl>
                    {app.page ? (
                      <Link to={app.page} className="btn-primary glow-btn self-start rounded-full">
                        {t.solutions.discover} {app.name}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <Link to="/contact" className="btn-ghost self-start rounded-full">
                        {t.progress.notify}
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-sm text-slate">{t.solutions.workingNames}</p>
      </section>

      <section className="border-t border-line bg-mist py-20 md:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight md:text-[2.4rem]">{t.solutions.commonTitle}</h2>
          <div data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.solutions.common.map((c, i) => ({ ...c, icon: COMMON_ICONS[i]! })).map((c) => (
              <div key={c.title} className="lift group rounded-2xl border border-line bg-surface p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-science/10 text-science transition-transform duration-500 group-hover:rotate-12">
                  <c.icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
