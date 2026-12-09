import { Download, Github, Linkedin, Mail } from "lucide-react";
import Section from "./Section";
import { profile } from "../data";

const clean = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function Contact() {
  const cards = [
    {
      Icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      wide: true,
    },
    {
      Icon: Linkedin,
      label: "LinkedIn",
      value: clean(profile.linkedin),
      href: profile.linkedin,
    },
    {
      Icon: Github,
      label: "GitHub",
      value: clean(profile.github),
      href: profile.github,
    },
    ...(profile.resume
      ? [
          {
            Icon: Download,
            label: "Resume",
            value: "Download PDF",
            href: profile.resume,
            wide: true,
            download: true,
          },
        ]
      : []),
  ];

  return (
    <Section
      id="contact"
      name="Contact"
      title="Have a project or a role in mind? Let's talk."
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-mist">
            I am open to full-time roles, freelance projects and collaborations.
            Send me a note and I will reply within two working days.
          </p>
          <p className="mt-6 font-semibold">Based in {profile.location}</p>
          <p className="text-mist">Open to remote and hybrid roles.</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {cards.map(({ Icon, label, value, href, wide, download }) => (
            <li key={label} className={wide ? "sm:col-span-2" : ""}>
              <a
                href={href}
                download={download || undefined}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex h-full items-center gap-4 rounded-lg bg-canvas p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-blue hover:text-white"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-blue transition group-hover:text-ink">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-bold">
                    {label}
                  </span>
                  <span className="block truncate text-sm text-mist transition group-hover:text-white/85">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
