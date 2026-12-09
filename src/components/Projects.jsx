import { ExternalLink, Github } from "lucide-react";
import Section from "./Section";
import { projects } from "../data";

function Project({ p }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-frame">
      <div
        className="p-4"
        style={{
          background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})`,
        }}
      >
        <div className="overflow-hidden rounded-md bg-paper shadow-lg">
          <div
            className="flex items-center gap-1.5 bg-canvas px-3 py-2"
            aria-hidden="true"
          >
            <i className="h-2 w-2 rounded-full bg-coral" />
            <i className="h-2 w-2 rounded-full bg-sun" />
            <i className="h-2 w-2 rounded-full bg-emerald-500" />
          </div>
          {p.image ? (
            <img
              src={p.image}
              alt={`${p.title} screenshot`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid aspect-[16/10] place-items-center p-4 text-center font-display text-xl font-bold text-ink">
              {p.title}
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold">{p.title}</h3>
        <p className="mt-2 flex-1 text-mist">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <li
              key={t}
              className="rounded bg-canvas px-2 py-1 text-xs font-semibold"
            >
              {t}
            </li>
          ))}
        </ul>
        {(p.live || p.repo) && (
          <div className="mt-5 flex gap-4 text-sm font-semibold">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-blue hover:underline"
              >
                <ExternalLink size={16} aria-hidden="true" /> Live demo
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-blue hover:underline"
              >
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" name="Projects" title="Selected work.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Project key={p.title} p={p} />
        ))}
      </div>
    </Section>
  );
}
