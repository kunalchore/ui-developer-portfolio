import { profile } from "../data";

const specialization = [
  "React.js",
  "Tailwind CSS",
  "JavaScript",
  "Figma",
  "Responsive Design",
  "Accessibility",
];

const key = "text-sky-300";
const str = "text-emerald-300";
const kw = "text-[#C792EA]";

// Each line: [indent level, content]
const lines = [
  [
    0,
    <>
      <span className={kw}>const</span> developer = {"{"}
    </>,
  ],
  [
    1,
    <>
      <span className={key}>name</span>:{" "}
      <span className={str}>'{profile.name}'</span>,
    </>,
  ],
  [
    1,
    <>
      <span className={key}>role</span>:{" "}
      <span className={str}>'{profile.role}'</span>,
    </>,
  ],
  [
    1,
    <>
      <span className={key}>experience</span>:{" "}
      <span className={str}>'{profile.experience}'</span>,
    </>,
  ],
  [
    1,
    <>
      <span className={key}>specialization</span>: [
    </>,
  ],
  ...specialization.map((s) => [
    2,
    <>
      <span className={str}>'{s}'</span>,
    </>,
  ]),
  [1, <>],</>],
  [
    1,
    <>
      <span className={key}>available</span>: <span className={kw}>true</span>
    </>,
  ],
  [0, <>{"}"}</>],
];

export default function CodeCard() {
  return (
    <div
      role="img"
      aria-label={`Code snippet describing ${profile.name}, ${profile.role}`}
      className="grid h-full w-full place-items-center frame-bg p-4"
    >
      <div className="w-full -rotate-3 overflow-hidden rounded-xl bg-[#0B1024] shadow-2xl ring-1 ring-white/10 transition duration-500 hover:rotate-0">
        <div className="flex gap-1.5 px-4 pt-3" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-coral" />
          <i className="h-2.5 w-2.5 rounded-full bg-sun" />
          <i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <ol className="px-4 pb-4 pt-3 font-mono text-[12px] leading-6 text-white/90 sm:text-[13px]">
          {lines.map(([indent, content], i) => (
            <li key={i} className="flex gap-3 whitespace-nowrap">
              <span className="w-5 shrink-0 select-none text-right text-white/30">
                {i + 1}
              </span>
              <code style={{ paddingLeft: `${indent * 1}rem` }}>{content}</code>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
