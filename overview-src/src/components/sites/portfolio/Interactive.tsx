"use client";

import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Content } from "./content";
import { SectionTitle } from "./Sections";

function Rail({ id, title, children, dark = true, c }: { id: string; title: string; children: ReactNode; dark?: boolean; c: Content }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ start: true, end: false, progress: 0 });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2, progress: max > 0 ? el.scrollLeft / max : 1 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const btn = cn(
    "grid size-10 place-items-center rounded-full transition-colors disabled:opacity-30",
    dark ? "text-white hover:bg-white/10" : "text-pf-ink hover:bg-black/5",
  );

  return (
    <section aria-labelledby={id} className={cn("py-16 lg:py-20", dark ? "pf-stripes bg-pf-night text-white" : "bg-pf-paper")}>
      <div className="pf-container mb-8 flex items-end justify-between gap-4">
        <div className="grow">
          <SectionTitle id={id} dark={dark}>
            {title}
          </SectionTitle>
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" className={btn} onClick={() => step(-1)} disabled={state.start} aria-label={c.ui.prev}>
            <ChevronLeft className="size-6" />
          </button>
          <button type="button" className={btn} onClick={() => step(1)} disabled={state.end} aria-label={c.ui.next}>
            <ChevronRight className="size-6" />
          </button>
        </div>
      </div>
      <div ref={ref} onScroll={update} className="pf-no-scrollbar pf-rail-pad snap-x snap-mandatory overflow-x-auto">
        <ul className="pf-rail-inset inline-flex min-w-full items-stretch gap-4">{children}</ul>
      </div>
      <div className="pf-container mt-8">
        <div className={cn("h-1 w-full rounded-full", dark ? "bg-white/15" : "bg-black/10")}>
          <div className="h-full rounded-full bg-pf-green-bright transition-[width] duration-200" style={{ width: `${Math.max(8, state.progress * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}

export function Timeline({ c }: { c: Content }) {
  const { timeline } = c;
  return (
    <Rail id="parcours" title={c.ui.journey} c={c}>
      {timeline.map((t, i) => (
        <li key={`${t.year}-${t.title}`} data-card className="flex w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-pf-night-3 sm:w-[300px]">
          <div className="relative flex h-[120px] items-end bg-gradient-to-br from-pf-green-deep via-pf-night-3 to-pf-night-3 p-4">
            <span className="pf-display text-[64px] text-white">{t.year}</span>
            <span className="absolute top-4 right-4 text-[13px] font-bold text-white/50">
              {String(i + 1).padStart(2, "0")}/{String(timeline.length).padStart(2, "0")}
            </span>
          </div>
          <div className="flex grow flex-col gap-2 p-4">
            <h3 className="text-[19px] leading-6 font-bold">{t.title}</h3>
            <p className="text-[15px] leading-6 text-white/75">{t.text}</p>
            <p className="mt-auto flex items-center gap-1 pt-2 text-[13px] text-white/55">
              <MapPin className="size-3.5" /> {t.place}
            </p>
          </div>
        </li>
      ))}
    </Rail>
  );
}

export function Volunteering({ c }: { c: Content }) {
  const { volunteering } = c;
  return (
    <Rail id="benevolat" title={c.ui.volunteering} dark={false} c={c}>
      {volunteering.map((v) => (
        <li key={v.title} data-card className="flex w-[240px] shrink-0 snap-start flex-col gap-3 rounded-xl border border-pf-rule bg-white p-5 sm:w-[280px]">
          <span className="text-[14px] font-bold text-pf-green">{v.year}</span>
          <h3 className="pf-display text-[24px] text-pf-ink">{v.title}</h3>
          <p className="mt-auto text-[15px] font-semibold text-pf-muted">{v.sport}</p>
        </li>
      ))}
    </Rail>
  );
}

function Dots({ level, of }: { level: number; of: string }) {
  return (
    <span className="flex gap-1" aria-label={`${level} ${of}`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, level - i));
        return (
          <span key={i} className="relative size-3 overflow-hidden rounded-full bg-current/20">
            <span className="absolute inset-y-0 left-0 bg-current" style={{ width: `${fill * 100}%` }} />
          </span>
        );
      })}
    </span>
  );
}

function Podium({ c }: { c: Content }) {
  const top = c.languages.slice(0, 3);
  const order = [1, 0, 2];
  const heights = ["sm:min-h-[300px]", "sm:min-h-[260px]", "sm:min-h-[230px]"];
  return (
    <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
      {order.map((idx) => {
        const l = top[idx];
        return (
          <div
            key={l.name}
            className={cn(
              "pf-stripes relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-xl p-5 text-white",
              idx === 0 ? "order-first bg-pf-green sm:order-none" : "bg-pf-night-3",
              heights[idx],
            )}
          >
            <span className="pf-display text-[40px] normal-case">{c.ui.ordinals[idx]}</span>
            <div className="flex flex-col gap-2">
              <h3 className="pf-display text-[32px]">{l.name}</h3>
              <p className="text-[15px] text-white/80">{l.note}</p>
              <Dots level={l.level} of={c.ui.outOf5} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Skills({ c }: { c: Content }) {
  const { languages, tools, softSkills } = c;
  const tabs = [
    { id: "langues", label: c.ui.languagesTab },
    { id: "outils", label: c.ui.toolsTab },
  ] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("langues");

  return (
    <section aria-labelledby="competences" className="bg-white py-16 lg:py-20">
      <div className="pf-container">
        <SectionTitle id="competences">{c.ui.skills}</SectionTitle>
      </div>
      <div className="sticky top-[108px] z-10 mt-8 border-b border-pf-rule bg-white md:top-[120px]">
        <div role="tablist" aria-label={c.ui.skillsType} className="pf-container flex">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative h-14 px-4 text-[16px] font-bold uppercase transition-colors sm:px-6",
                tab === t.id ? "text-pf-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-pf-green" : "text-pf-muted hover:text-pf-ink",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="pf-container pt-10">
        {tab === "langues" ? (
          <div role="tabpanel" id="panel-langues" aria-labelledby="tab-langues" className="flex flex-col gap-10">
            <Podium c={c} />
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-pf-ink text-[13px] font-bold tracking-wide uppercase">
                  <th className="py-3 pr-4 font-bold">{c.ui.pos}</th>
                  <th className="py-3 pr-4 font-bold">{c.ui.language}</th>
                  <th className="hidden py-3 pr-4 font-bold sm:table-cell">{c.ui.level}</th>
                  <th className="py-3 text-right font-bold">{c.ui.score}</th>
                </tr>
              </thead>
              <tbody>
                {languages.map((l, i) => (
                  <tr key={l.name} className="border-b border-pf-rule text-[16px]">
                    <td className="py-4 pr-4 font-bold">{i + 1}</td>
                    <td className="py-4 pr-4 font-semibold">{l.name}</td>
                    <td className="hidden py-4 pr-4 text-pf-muted sm:table-cell">{l.note}</td>
                    <td className="py-4 text-pf-green">
                      <span className="flex justify-end">
                        <Dots level={l.level} of={c.ui.outOf5} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div role="tabpanel" id="panel-outils" aria-labelledby="tab-outils" className="flex flex-col gap-10">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tools.map((t) => (
                <li key={t.name} className="flex flex-col gap-1 rounded-xl bg-pf-paper p-5">
                  <span className="pf-display text-[24px]">{t.name}</span>
                  <span className="text-[15px] text-pf-muted">{t.note}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-4">
              <h3 className="text-[14px] font-bold tracking-wide text-pf-muted uppercase">{c.ui.qualities}</h3>
              <ul className="flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <li key={s} className="rounded-full border-2 border-pf-ink px-4 py-1.5 text-[15px] font-bold">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
