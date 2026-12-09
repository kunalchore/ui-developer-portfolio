import Section from './Section'
import { experience } from '../data'

export default function Experience() {
  return (
    <Section id="experience" name="Experience" title="Where I have worked.">
      <ol className="relative ml-2 space-y-10 border-l-2 border-ink/10">
        {experience.map((e) => (
          <li key={e.role + e.company} className="relative pl-8">
            <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-blue bg-paper" aria-hidden="true" />
            <p className="text-sm font-semibold text-blue">{e.period}</p>
            <h3 className="font-display text-xl font-bold">{e.role}, {e.company}</h3>
            <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-mist marker:text-blue">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
