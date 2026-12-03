import { createFileRoute, Link } from "@tanstack/react-router";
import { SuiteNetwork } from "@/components/site/SuiteNetwork";
import { NetworkField } from "@/components/site/NetworkField";
import { Marquee } from "@/components/site/Marquee";
import { useT } from "@/i18n";
import { ProgressBoard } from "@/components/site/SuiteProgress";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const t = useT();

  return (
    <>
      {/* Hero */}
      <section data-hero className="relative overflow-hidden bg-night">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[36rem] w-[36rem] rounded-full bg-science/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-48 left-[-10rem] h-[28rem] w-[28rem] rounded-full bg-teal/15 blur-3xl" aria-hidden="true" />
        <NetworkField />
        <div className="wrap relative grid items-center gap-10 pb-12 pt-28 md:pb-24 md:pt-36 lg:grid-cols-[1.05fr_1fr]">
          <div className="hero-in">
            <p className="font-display text-lg font-medium text-teal">Science, engineered digitally.</p>
            <h1 className="mt-4 text-[2.6rem] font-semibold leading-[1.05] text-white md:text-[3.8rem]">
              {t.home.title1}
              <span className="text-sheen">{t.home.titleAccent}</span>
              {t.home.title2}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              {t.home.lead}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/solutions" className="btn-primary glow-btn rounded-full">
                {t.home.ctaRange}
              </Link>
              <Link to="/contact" className="btn-ghost-dark rounded-full">
                {t.home.ctaContact}
              </Link>
            </div>
          </div>
          <div className="float-slow flex justify-center lg:justify-end">
            <SuiteNetwork />
          </div>
        </div>
      </section>

      <Marquee />

      {/* Présentation */}
      <section className="wrap grid gap-10 py-20 md:grid-cols-[1fr_1.4fr] md:py-28">
        <h2 className="text-3xl font-semibold leading-tight md:text-[2.6rem]">
          {t.home.aboutTitle}
        </h2>
        <div data-stagger className="space-y-5 text-lg leading-relaxed text-slate">
          <p>{t.home.about1}</p>
          <p>{t.home.about2}</p>
        </div>
      </section>

      {/* Solutions */}
      <section className="border-y border-line bg-mist py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-3xl font-semibold leading-tight md:text-[2.6rem]">{t.home.rangeTitle}</h2>
            <p className="lead mt-5">{t.progress.lead}</p>
            <Link to="/solutions" className="btn-primary glow-btn mt-8 rounded-full">
              {t.home.rangeAll}
            </Link>
          </div>
          <div data-reveal>
            <ProgressBoard />
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="wrap py-20 md:py-28">
        <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-[2.6rem]">{t.home.valuesTitle}</h2>
        <dl data-stagger className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {t.home.values.map((v) => (
            <div key={v.name} className="border-t-2 border-teal pt-5">
              <dt className="font-display text-lg font-semibold">{v.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate">{v.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Appel à l'action */}
      <section className="wrap pb-20 md:pb-28">
        <div data-reveal className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-gradient-to-br from-science to-[#1d5f99] px-8 py-10 text-white md:flex-row md:items-center md:px-12">
          <NetworkField density={0.6} />
          <div className="relative">
            <h2 className="text-2xl font-semibold text-white md:text-3xl">{t.home.ctaTitle}</h2>
            <p className="mt-2 text-white/80">{t.home.ctaText}</p>
          </div>
          <Link to="/contact" className="btn relative rounded-full bg-white text-science transition-transform hover:-translate-y-0.5 hover:bg-white/90">
            {t.home.ctaContact}
          </Link>
        </div>
      </section>
    </>
  );
}
