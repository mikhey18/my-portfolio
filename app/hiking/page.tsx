import { ProjectLayout } from "@/components/ProjectLayout";
import { ContactForm } from "@/components/ContactForm";
import { MapPin, Compass, Camera } from "lucide-react";

const advantages = [
  {
    title: "Карты и маршруты",
    description:
      "Офлайн-карты, треки и готовые маршруты для пеших и горных походов.",
    icon: MapPin,
  },
  {
    title: "Навигация",
    description:
      "Точное определение местоположения и подсказки по ориентирам.",
    icon: Compass,
  },
  {
    title: "Фото и отзывы",
    description:
      "Галерея мест и отзывы путешественников для планирования поездок.",
    icon: Camera,
  },
];

export default function HikingPage() {
  return (
    <ProjectLayout
      title="Проект: Прогулки"
      description="Маршруты, карты и гиды для путешественников: офлайн-карты, треки, навигация и сообщество любителей походов."
      image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80"
      imageAlt="Горный поход"
      advantages={advantages}
    >
      <ContactForm />
    </ProjectLayout>
  );
}
