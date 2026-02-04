import Link from "next/link";
import { Code2, Mail, Github, Linkedin } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Главная" },
  { href: "/cars", label: "Авто" },
  { href: "/hiking", label: "Прогулки" },
  { href: "/food", label: "Пельмени" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 md:py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 md:flex-row">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-slate-400" />
            <span className="text-sm font-medium text-slate-300 sm:text-base">
              Разработчик современных решений
            </span>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {footerLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-slate-400 transition-colors hover:text-white sm:text-base"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="mailto:hello@example.com"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              aria-label="Email"
            >
              <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>
            <a
              href="#"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>
            <a
              href="#"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-slate-500 sm:mt-8 sm:text-sm">
          © {new Date().getFullYear()} Портфолио. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
