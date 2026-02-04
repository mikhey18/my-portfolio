import Link from "next/link";
import { ArrowRight, Car, Mountain, UtensilsCrossed } from "lucide-react";

const projects = [
  {
    href: "/cars",
    title: "Авто",
    description: "Сервисы и приложения для автомобильной тематики",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    icon: Car,
  },
  {
    href: "/hiking",
    title: "Прогулки",
    description: "Маршруты, карты и гиды для путешественников",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    icon: Mountain,
  },
  {
    href: "/food",
    title: "Пельмени",
    description: "Рецепты, доставка и всё о любимой еде",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
    icon: UtensilsCrossed,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/50 bg-gradient-to-b from-slate-900/50 to-slate-950 px-4 py-16 sm:px-6 sm:py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Разработчик современных решений
          </h1>
          <p className="mt-4 text-base text-slate-300 sm:mt-6 sm:text-lg md:text-xl">
            Создаю удобные продукты: от авто-сервисов до приложений о еде и
            путешествиях.
          </p>
          <Link
            href="#projects"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-base font-medium text-slate-950 transition-all hover:bg-slate-200 hover:shadow-lg hover:shadow-white/10 sm:mt-10 sm:px-6"
          >
            Смотреть проекты
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Project cards */}
      <section
        id="projects"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20"
      >
        <h2 className="mb-8 text-center text-2xl font-semibold text-white sm:mb-10 md:mb-12 md:text-3xl">
          Проекты
        </h2>
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          {projects.map(({ href, title, description, image, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 transition-all duration-300 hover:border-slate-600 hover:shadow-xl hover:shadow-slate-900/50"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 sm:bottom-4 sm:left-4 sm:right-4 sm:gap-3">
                  <span className="rounded-lg bg-white/10 p-1.5 backdrop-blur-sm sm:p-2">
                    <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                  </span>
                  <span className="text-lg font-semibold text-white sm:text-xl">
                    {title}
                  </span>
                </div>
              </div>
              <div className="flex flex-col p-4 sm:p-5">
                <p className="flex-1 text-sm text-slate-400 transition-colors group-hover:text-slate-300 sm:text-base">
                  {description}
                </p>
                <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-600/80 bg-slate-800/50 px-3 py-2 text-sm font-medium text-white transition-all group-hover:border-slate-500 group-hover:bg-slate-700/50">
                  Подробнее
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
