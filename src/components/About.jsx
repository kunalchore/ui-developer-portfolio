import Section from "./Section";
import { about } from "../data";

export default function About() {
  return (
    <Section
      id="about"
      name="About me"
      title="I care about the last 10% of a design."
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4 text-lg leading-relaxed text-mist">
          {about.paragraphs.map((p) => (
            <p key={p} className="max-w-prose">
              {p}
            </p>
          ))}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.highlights.map(([t, d]) => (
              <div key={t} className="border-l-2 border-blue pl-4">
                <h3 className="font-display text-lg font-bold text-ink">{t}</h3>
                <p className="mt-1 text-sm">{d}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="self-start rotate-1 rounded bg-sun p-6 shadow-frame transition hover:rotate-0 #12152B">
          <p className="font-display text-xl font-bold leading-snug">
            {about.goal}
          </p>
        </aside>
      </div>
    </Section>
  );
}
