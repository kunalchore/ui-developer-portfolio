import Section from './Section'
import { skillGroups } from '../data'

export default function Skills() {
  return (
    <Section id="skills" name="Skills" title="The tools I use to design, build and ship.">
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <h3 className="mb-3 font-display text-lg font-bold">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="cursor-default rounded-full bg-canvas px-3.5 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-blue hover:text-white">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
