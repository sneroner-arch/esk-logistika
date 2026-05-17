import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ЕСК·Логистика — грузоперевозки по России и странам СНГ",
  description:
    "ЕСК·Логистика — сборные грузы и выделенный транспорт по России и ЕАЭС, доставка стройматериалов на объекты застройщиков, складское хранение, маркетплейсы. 10 стран, 300+ направлений, диспетчерская 24/7.",
  keywords: [
    "грузоперевозки по России",
    "сборные грузы",
    "выделенный транспорт FTL",
    "доставка стройматериалов",
    "международные перевозки СНГ",
    "перевозки Казахстан Беларусь Армения",
    "складское хранение",
    "фулфилмент маркетплейсы",
    "ЕСК Логистика",
  ],
  openGraph: {
    title: "ЕСК·Логистика — перевозки по России и СНГ",
    description:
      "Сборные и выделенные перевозки, доставка стройматериалов, склад, маркетплейсы. 10 стран, 300+ направлений.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/png" href="/mark.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
