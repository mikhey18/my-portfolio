import { ProjectLayout } from "@/components/ProjectLayout";
import { ContactForm } from "@/components/ContactForm";
import { UtensilsCrossed, Truck, Heart } from "lucide-react";

const advantages = [
  {
    title: "Рецепты и советы",
    description:
      "Пошаговые рецепты пельменей, соусы и идеи для домашней кухни.",
    icon: UtensilsCrossed,
  },
  {
    title: "Доставка",
    description:
      "Заказ готовых пельменей и полуфабрикатов с отслеживанием доставки.",
    icon: Truck,
  },
  {
    title: "Сообщество",
    description:
      "Отзывы, рейтинги заведений и обмен опытом с единомышленниками.",
    icon: Heart,
  },
];

export default function FoodPage() {
  return (
    <ProjectLayout
      title="Проект: Пельмени"
      description="Всё о любимой еде: рецепты, доставка пельменей, рейтинги кафе и сообщество ценителей домашней кухни."
      image="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200&q=80"
      imageAlt="Пельмени"
      advantages={advantages}
    >
      <ContactForm />
    </ProjectLayout>
  );
}
