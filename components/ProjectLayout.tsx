import { LucideIcon } from "lucide-react";

interface Advantage {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface ProjectLayoutProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  advantages: Advantage[];
  children: React.ReactNode;
}

export function ProjectLayout({
  title,
  description,
  image,
  imageAlt,
  advantages,
  children,
}: ProjectLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 md:py-16">
      <section className="mb-12 sm:mb-16 md:mb-20">
        <h1 className="mb-3 text-2xl font-bold text-white sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
          {description}
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800/80 sm:mt-8">
          <img
            src={image}
            alt={imageAlt}
            className="h-[240px] w-full object-cover sm:h-[320px] md:h-[400px]"
          />
        </div>
      </section>

      <section className="mb-12 sm:mb-16 md:mb-20">
        <h2 className="mb-6 text-xl font-semibold text-white sm:mb-8 sm:text-2xl md:mb-10">
          Преимущества
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {advantages.map(({ title: advTitle, description: advDesc, icon: Icon }) => (
            <div
              key={advTitle}
              className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 transition-all hover:border-slate-700 hover:bg-slate-900/60 sm:p-6"
            >
              <div className="mb-3 text-slate-400 sm:mb-4">
                <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-white sm:text-lg">
                {advTitle}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                {advDesc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>{children}</section>
    </div>
  );
}
