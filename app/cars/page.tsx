import { ProjectLayout } from "@/components/ProjectLayout";
import { ContactForm } from "@/components/ContactForm";
import { Car, Gauge, Shield, Wrench } from "lucide-react";

const advantages = [
  {
    title: "Удобный интерфейс",
    description:
      "Понятные экраны для поиска авто, сравнения и оформления заявок.",
    icon: Gauge,
  },
  {
    title: "Безопасность данных",
    description:
      "Защищённое хранение документов и персональной информации пользователей.",
    icon: Shield,
  },
  {
    title: "Сервис и поддержка",
    description:
      "Интеграция с сервисными центрами и напоминания о ТО.",
    icon: Wrench,
  },
];

export default function CarsPage() {
  return (
    <ProjectLayout
      title="Проект: Авто"
      description="Сервисы и приложения для автомобильной тематики: подбор авто, сравнение моделей, напоминания о ТО и удобный личный кабинет для водителей."
      image="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80"
      imageAlt="Автомобиль"
      advantages={advantages}
    >
      <ContactForm />
    </ProjectLayout>
  );
}
