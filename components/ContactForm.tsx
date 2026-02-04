"use client";

import { Send } from "lucide-react";

export function ContactForm() {
  return (
    <section className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 sm:p-6 md:p-8 lg:p-12">
      <h2 className="mb-2 text-xl font-semibold text-white sm:text-2xl">
        Обратная связь
      </h2>
      <p className="mb-6 text-sm text-slate-400 sm:mb-8 sm:text-base">
        Оставьте сообщение — отвечу в ближайшее время.
      </p>
      <form className="flex flex-col gap-5 sm:gap-6">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-slate-300 sm:text-base"
          >
            Имя
          </label>
          <input
            id="name"
            type="text"
            placeholder="Ваше имя"
            className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-3 text-base text-white placeholder-slate-500 transition-colors focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-300 sm:text-base"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="email@example.com"
            className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-3 text-base text-white placeholder-slate-500 transition-colors focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-slate-300 sm:text-base"
          >
            Сообщение
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Ваше сообщение..."
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-3 text-base text-white placeholder-slate-500 transition-colors focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-base font-medium text-slate-950 transition-all hover:bg-slate-200 hover:shadow-lg hover:shadow-white/10 sm:px-6"
        >
          Отправить
          <Send className="h-5 w-5" />
        </button>
      </form>
    </section>
  );
}
