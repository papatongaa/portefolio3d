import { MapPin } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Content } from "./content";

export function SectionTitle({ id, children, dark }: { id: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="pf-marker block w-full" aria-hidden />
      <h2 id={id} className={cn("pf-display text-[34px] sm:text-[44px] lg:text-[52px]", dark ? "text-white" : "text-pf-ink")}>
        {children}
      </h2>
    </div>
  );
}

function Intro({ c }: { c: Content }) {
  const { profile, quickLinks } = c;
  return (
    <div className="flex flex-col gap-6 pt-8 pb-6 md:flex-row md:items-end md:justify-between md:pt-12">
      <div className="flex flex-col gap-3">
        <h1 className="pf-display text-[44px] text-white sm:text-[64px] lg:text-[80px]">
          {profile.firstName} <span className="text-pf-green-bright">{profile.lastName}</span>
        </h1>
        <p className="text-[18px] font-semibold text-white/80 sm:text-[20px]">{profile.role}</p>
      </div>
      <ul className="pf-no-scrollbar -mx-[var(--pf-gutter)] flex gap-2 overflow-x-auto px-[var(--pf-gutter)] md:mx-0 md:max-w-[520px] md:flex-wrap md:justify-end md:px-0">
        {quickLinks.map((q) => (
          <li key={q} className="shrink-0 rounded-full bg-white/10 px-4 py-2 text-[14px] font-semibold whitespace-nowrap text-white">
            {q}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeroCard({ c }: { c: Content }) {
  const { heroProject } = c;
  return (
    <a href={heroProject.href} className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-xl bg-black sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[520px]">
      <Image
        src={heroProject.image}
        alt={heroProject.imageAlt}
        fill
        preload
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="object-cover object-[55%_30%] transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="pf-caption-gradient relative flex w-full flex-col items-start gap-3 p-5 pt-24 sm:p-7">
        <span className="rounded bg-pf-green px-2 py-0.5 text-[12px] font-bold tracking-wide text-white uppercase">{heroProject.tag}</span>
        <h3 className="pf-display max-w-[620px] text-[26px] text-white group-hover:underline sm:text-[34px]">{heroProject.title}</h3>
      </div>
    </a>
  );
}

function ExperienceCard({ e }: { e: Content["experiences"][number] }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-pf-night-3">
      <div className="pf-stripes relative flex h-[92px] items-end justify-between bg-pf-green-deep px-4 pb-3">
        <span className="pf-display text-[46px] text-white/90">{e.year}</span>
        <span className="text-right text-[12px] font-semibold text-white/70">{e.period}</span>
      </div>
      <div className="flex grow flex-col gap-2 p-4">
        <h3 className="text-[18px] leading-6 font-bold text-white">{e.company}</h3>
        <p className="text-[14px] font-semibold text-pf-green-bright">{e.title}</p>
        <p className="flex items-center gap-1 text-[13px] text-white/60">
          <MapPin className="size-3.5" /> {e.place}
        </p>
        <ul className="mt-1 flex flex-col gap-1.5 text-[14px] leading-5 text-white/80">
          {e.points.map((p) => (
            <li key={p} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-pf-green-bright" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Featured({ c }: { c: Content }) {
  const { experiences, keyFacts } = c;
  return (
    <section aria-labelledby="projets" className="bg-pf-night pb-16 text-white">
      <div className="pf-container">
        <Intro c={c} />
        <h2 id="projets" className="sr-only">
          {c.ui.projectsTitle}
        </h2>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_300px]">
          <HeroCard c={c} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {experiences.map((e) => (
              <ExperienceCard key={e.company} e={e} />
            ))}
          </div>
          <ul className="grid content-start gap-x-6 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4 xl:col-span-1 xl:grid-cols-1">
            {keyFacts.map((f) => (
              <li key={f.title} className="flex flex-col gap-1 border-t border-white/15 py-4">
                <span className="text-[16px] leading-5 font-bold">{f.title}</span>
                <span className="text-[14px] leading-5 text-white/60">{f.meta}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function CarZero({ c }: { c: Content }) {
  const { carzero } = c;
  return (
    <section id="carzero" aria-labelledby="carzero-title" className="bg-pf-night-2 py-16 text-white lg:py-24">
      <div className="pf-container grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_440px]">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <Image src={carzero.icon} alt="" width={56} height={56} className="size-14 rounded-xl" />
            <span className="text-[14px] font-bold tracking-[0.2em] text-pf-green-bright uppercase">{c.ui.flagship}</span>
          </div>
          <h2 id="carzero-title" className="pf-display text-[40px] sm:text-[56px]">
            CarZero
          </h2>
          <p className="max-w-[720px] text-[20px] leading-7 font-semibold text-white sm:text-[22px] sm:leading-8">{carzero.intro}</p>
          <dl className="flex flex-wrap gap-x-10 gap-y-3">
            {carzero.figures.map((f) => (
              <div key={f.label} className="flex items-baseline gap-3">
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-[44px] leading-none font-black text-pf-green italic">{f.value}</dd>
                <dd className="max-w-[150px] text-[14px] leading-5 font-semibold text-white/70" aria-hidden>{f.label}</dd>
              </div>
            ))}
          </dl>
          {carzero.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="max-w-[720px] text-[17px] leading-7 text-white/75">
              {p}
            </p>
          ))}
          <ul className="flex flex-wrap gap-2 pt-2">
            {carzero.features.map((f) => (
              <li key={f} className="rounded-full border border-white/20 px-4 py-1.5 text-[14px] font-semibold">
                {f}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {carzero.stores.map((st) => (
              <a key={st.href} href={st.href} target="_blank" rel="noopener noreferrer" className="block leading-none transition-opacity hover:opacity-85">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={st.img} alt={st.alt} width={st.w * 1.2} height={st.h * 1.2} className={st.h === 50 ? "-my-[6px] h-[60px] w-auto" : "h-12 w-auto"} />
              </a>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute -inset-6 -skew-y-6 rounded-3xl bg-pf-green/20 blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <Image src={carzero.visual} alt={carzero.visualAlt} width={1200} height={1500} sizes="420px" className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Education({ c }: { c: Content }) {
  const { education } = c;
  return (
    <section aria-labelledby="formation" className="bg-white py-16 lg:py-20">
      <div className="pf-container flex flex-col gap-10">
        <SectionTitle id="formation">{c.ui.education}</SectionTitle>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {education.map((e) => (
            <article
              key={e.title}
              className={cn(
                "flex flex-col gap-4 rounded-xl p-6",
                e.large ? "pf-stripes bg-pf-night text-white md:col-span-2 lg:p-8" : "bg-pf-paper text-pf-ink",
              )}
            >
              <span className={cn("text-[14px] font-bold", e.large ? "text-pf-green-bright" : "text-pf-green")}>{e.period}</span>
              <h3 className={cn("pf-display", e.large ? "text-[30px] sm:text-[38px]" : "text-[24px]")}>{e.title}</h3>
              <p className={cn("text-[16px] font-semibold", e.large ? "text-white/80" : "text-pf-muted")}>{e.school}</p>
              <ul className="mt-auto flex flex-col gap-2 pt-2">
                {e.points.map((p) => (
                  <li key={p} className={cn("text-[15px] leading-6", e.large ? "text-white/75" : "text-pf-muted")}>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustedBy({ c }: { c: Content }) {
  const { trustedBy } = c;
  const bg = ["bg-pf-night-2", "bg-pf-night-3", "bg-pf-line"];
  return (
    <section aria-labelledby="confiance" className="text-white">
      {trustedBy.map((tier, i) => (
        <div key={i} className={bg[i]}>
          <div className="pf-container flex flex-col gap-8 py-10">
            {i === 0 ? (
              <h2 id="confiance" className="pf-display text-[28px] sm:text-[36px]">
                {c.ui.trusted}
              </h2>
            ) : null}
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
              {tier.map((name) => (
                <li key={name} className={cn("pf-display text-center text-white/85", i === 0 ? "text-[26px] sm:text-[32px]" : "text-[18px] sm:text-[20px]")}>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}

