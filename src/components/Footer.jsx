import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data";

export default function Footer() {
  const social = [
    [Github, "GitHub", profile.github],
    [Linkedin, "LinkedIn", profile.linkedin],
    [Mail, "Email", `mailto:${profile.email}`],
  ];
  return (
    <footer className="mt-16 bg-bar text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-white/70">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <ul className="flex gap-2">
          {social.map(([Icon, label, href]) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-blue"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
