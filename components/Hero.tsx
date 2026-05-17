import Image from "next/image";
import { asset } from "@/lib/bp";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
      <Image
        src={asset("/logistics.jpg")}
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover grayscale"
      />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "linear-gradient(135deg, rgba(0,0,60,0.93) 0%, rgba(5,5,56,0.88) 45%, rgba(13,13,85,0.8) 100%)",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-grid-overlay opacity-30" aria-hidden />
      <div className="absolute -right-32 top-12 -z-10 h-[520px] w-[520px] rounded-full bg-brand-light/25 blur-3xl" aria-hidden />

      <div className="container-px">
        <div className="max-w-4xl">
          <div className="eyebrow-light mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-light" />
            ЕСК·Логистика&nbsp;·&nbsp;Перевозки по России и СНГ
          </div>

          <h1 className="h1">
            Грузоперевозки{" "}
            <span className="bg-gradient-to-r from-brand-light to-[#7ad3f3] bg-clip-text text-transparent">
              без срывов
            </span>
            <br />
            по России и странам ЕАЭС
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Сборные грузы и выделенный транспорт, профильная доставка
            стройматериалов на объекты застройщиков, складское хранение и
            фулфилмент для маркетплейсов. Своя диспетчерская 24/7 и проверенные
            перевозчики на регулярных маршрутах.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#contacts" className="btn-primary">
              Рассчитать перевозку
            </a>
            <a href="#services" className="btn-outline">
              Услуги
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          <Card kicker="География" value="10 стран" sub="Россия и СНГ" />
          <Card kicker="Направления" value="300+" sub="по России" />
          <Card kicker="Диспетчерская" value="24/7" sub="контроль рейса" />
          <Card kicker="Сборные грузы" value="от 1 кг" sub="между городами" />
        </div>
      </div>
    </section>
  );
}

function Card({
  kicker,
  value,
  sub,
}: {
  kicker: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
      <div className="font-display text-[11px] font-bold uppercase tracking-wider text-brand-light">
        {kicker}
      </div>
      <div className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-sm text-white/65">{sub}</div>
    </div>
  );
}
