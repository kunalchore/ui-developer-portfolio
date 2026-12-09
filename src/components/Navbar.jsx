import { useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data";
import useTheme from "../hooks/useTheme";

const links = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const dark = theme === "dark";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-bar/95 text-white shadow-frame backdrop-blur">
      <nav aria-label="Main" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            aria-label="Home"
            className="shrink-0 rounded-full bg-blue px-3.5 py-1.5 font-display text-sm font-extrabold"
          >
            {profile.initials}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="rounded-full px-3 py-1.5 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {profile.resume && (
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#12152B] transition hover:bg-sun"
              >
                <Download size={15} aria-hidden="true" /> Resume
              </a>
            )}
            <button
              className="rounded-full p-2 hover:bg-white/10 md:hidden"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <ul className="grid gap-1 pb-3 md:hidden">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/10"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
