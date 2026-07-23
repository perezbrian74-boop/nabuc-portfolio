import { useState } from "react";
import logoMark from "../assets/logo-mark.svg";
import logoText from "../assets/logo-text.svg";

const LINKS = ["Projects", "About", "Process", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 px-6 py-4 md:px-10 lg:px-[120px]">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2">
          <img src={logoMark} alt="" className="h-8 w-8 shrink-0 md:h-10 md:w-10" />
          <img src={logoText} alt="nabuc design" className="h-[19px] w-auto md:h-[30px]" />
        </div>

        <nav className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-xl tracking-[1px] text-white transition-opacity hover:opacity-70"
            >
              {link}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="mt-4 flex flex-col gap-4 pb-2 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-xl tracking-[1px] text-white"
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
