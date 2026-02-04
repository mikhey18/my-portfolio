"use client";

import { useState } from "react";
import Link from "next/link";
import { Code2, Car, Mountain, UtensilsCrossed, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Главная", icon: Code2 },
  { href: "/cars", label: "Авто", icon: Car },
  { href: "/hiking", label: "Прогулки", icon: Mountain },
  { href: "/food", label: "Пельмени", icon: UtensilsCrossed },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-semibold text-white transition-opacity hover:opacity-90 sm:text-lg"
          onClick={() => setIsOpen(false)}
        >
          <Code2 className="h-5 w-5 text-slate-300 sm:h-6 sm:w-6" />
          <span className="hidden sm:inline">Портфолио</span>
        </Link>
        
        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:bg-slate-800/60 hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div className="border-t border-slate-800/80 bg-slate-950 md:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium text-slate-300 transition-all hover:bg-slate-800/60 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
