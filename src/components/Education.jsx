import Section from './Section'
import { education } from '../data'

export default function Education() {
  return (
    <Section id="education" name="Education" title="Academic background and certifications.">
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-6">
          {education.degrees.map((d) => (
            <li key={d.title} className="border-l-2 border-blue pl-4">
              <h3 className="font-display text-lg font-bold">{d.title}</h3>
              <p className="text-mist">{d.place}</p>
              <p className="text-sm font-semibold text-blue">{d.period}</p>
            </li>
          ))}
        </ul>
        <div>
          <h3 className="mb-3 font-display text-lg font-bold">Certifications</h3>
          <ul className="space-y-2">
            {education.certifications.map((c) => (
              <li key={c} className="rounded bg-canvas px-4 py-3 font-medium">{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
