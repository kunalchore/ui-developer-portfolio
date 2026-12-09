import { useState } from "react";
import { profile } from "../data";
import { Download } from "lucide-react";
import CodeCard from "./CodeCard";

const Cursor = ({ label, className, tone }) => (
  <div
    className={`pointer-events-none absolute z-10 ${className}`}
    aria-hidden="true"
  >
    <svg width="22" height="22" viewBox="0 0 24 24" className={tone.text}>
      <path
        d="M3 2l7 19 3-8 8-3z"
        fill="currentColor"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
    <span
      className={`ml-4 -mt-1 inline-block rounded-full px-2.5 py-1 text-xs font-semibold text-white ${tone.bg}`}
    >
      {label}
    </span>
  </div>
);

const Handle = ({ pos }) => (
  <span
    aria-hidden="true"
    className={`absolute h-3 w-3 border-2 border-blue bg-white ${pos}`}
  />
);

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);
  const d = (ms) => ({ animationDelay: `${ms}ms` });
  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.25fr_1fr]"
    >
      <div>
        <p
          className="animate-rise inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-sm font-medium ring-1 ring-ink/10"
          style={d(0)}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> Available for
          new opportunities
        </p>
        <h1
          className="animate-rise mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          style={d(120)}
        >
          {profile.name} <br />
          <span className="text-mist">{profile.role}</span>
        </h1>
        <p
          className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-mist"
          style={d(240)}
        >
          {profile.tagline} {profile.intro}
        </p>
        <div className="animate-rise mt-9 flex flex-wrap gap-3" style={d(360)}>
          <a
            href="#projects"
            className="rounded-full bg-blue px-6 py-3 font-semibold text-white shadow-lg shadow-blue/30 transition hover:-translate-y-0.5 hover:bg-bar"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-full bg-paper px-6 py-3 font-semibold ring-1 ring-ink/15 transition hover:-translate-y-0.5 hover:ring-ink"
          >
            Contact me
          </a>
          {profile.resume && (
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 px-3 py-3 font-semibold underline decoration-blue decoration-2 underline-offset-4 transition hover:text-blue"
            >
              <Download size={18} aria-hidden="true" /> Download resume
            </a>
          )}
        </div>
      </div>

      {/* The one memorable moment: the portrait as a selected Figma layer, with live cursors. */}
      <div
        className="animate-rise relative mx-auto w-full max-w-sm"
        style={d(300)}
      >
        <div className="relative border-2 border-blue bg-paper p-0">
          <Handle pos="-left-1.5 -top-1.5" />
          <Handle pos="-right-1.5 -top-1.5" />
          <Handle pos="-bottom-1.5 -left-1.5" />
          <Handle pos="-bottom-1.5 -right-1.5" />
          <div className="frame-bg aspect-[4/5] overflow-hidden">
            {imgOk ? (
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full object-cover"
                onError={() => setImgOk(false)}
                width="360"
                height="450"
              />
            ) : (
              <CodeCard />
            )}
          </div>
        </div>
        <Cursor
          label="Recruiter"
          tone={{ text: "text-coral", bg: "bg-coral" }}
          className="-left-6 top-10 animate-drift"
        />
        <Cursor
          label="Hiring manager"
          tone={{ text: "text-emerald-600", bg: "bg-emerald-600" }}
          className="-right-4 bottom-24 animate-drift2"
        />
        <div className="absolute -right-3 top-6 z-10 -rotate-3 rounded bg-sun px-3 py-2 text-sm font-semibold shadow-frame sm:-right-8 #12152B ">
          Ship it.
        </div>
      </div>
    </section>
  );
}
