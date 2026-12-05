import { Mail } from "lucide-react";
import type { Content } from "./content";
import { Header } from "./Header";
import { Skills, Timeline, Volunteering } from "./Interactive";
import { CarZero, Education, Featured, TrustedBy } from "./Sections";

function Contact({ c }: { c: Content }) {
  const { hobbies, profile } = c;
  return (
    <footer id="contact" className="bg-pf-paper">
      <div className="pf-container grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-20">
        <div className="flex flex-col gap-6">
          <h2 className="pf-display text-[40px] sm:text-[56px]">{c.ui.contactTitle}</h2>
          <p className="max-w-[520px] text-[18px] leading-7 text-pf-muted">
            {c.ui.contactText}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-pf-ink px-6 text-[16px] font-bold text-white transition-colors hover:bg-pf-green"
          >
            <Mail className="size-4" /> {profile.email}
          </a>
        </div>
        <dl className="flex flex-col self-end">
          {hobbies.map((h) => (
            <div key={h.label} className="flex flex-col gap-1 border-t border-pf-rule py-5 sm:flex-row sm:gap-6">
              <dt className="w-32 shrink-0 text-[14px] font-bold tracking-wide text-pf-green uppercase">{h.label}</dt>
              <dd className="text-[17px] leading-6">{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="border-t border-pf-rule">
        <div className="pf-container flex flex-col justify-between gap-2 py-6 text-[14px] text-pf-muted sm:flex-row">
          <span className="font-semibold">
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
          </span>
          <a href="#top" className="font-semibold hover:text-pf-ink hover:underline">
            {c.ui.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}

export function Portfolio({ c }: { c: Content }) {
  return (
    <div id="top" className="pf-site" lang={c.lang}>
      <Header c={c} />
      <main id="contenu">
        <Featured c={c} />
        <CarZero c={c} />
        <Timeline c={c} />
        <Education c={c} />
        <Skills c={c} />
        <Volunteering c={c} />
        <TrustedBy c={c} />
      </main>
      <Contact c={c} />
    </div>
  );
}
