import Image from "next/image";
import ButtonLink from "@/app/components/ui/ButtonLink";

export default function PersonalCab() {
  return (
    <section className="pt-[73px]">
      {/* Основной заголовок секции */}
      <h1 className="text-2xl xl:text-[32px] leading-8 xl:leading-[40px] tracking-[0.05em] uppercase">
        Настраивайте сеть и управляйте всеми
        <br /> устройствами через единый личный кабинет
      </h1>

      <div className="pt-[31px] xl:flex gap-3">
        {/* Колонка с карточками */}
        <div className="flex flex-col gap-[10px] xl:gap-3 flex-grow">
          {/* Карточка 1: Мониторинг */}
          <div className="relative overflow-hidden h-[220px] rounded-[8px] border border-[#00E4F0]">
            <Image
              src="/images/mainBlue.png"
              alt=""
              aria-hidden
              fill
              className="object-cover"
            />
            <div className="relative z-10 h-full flex flex-col justify-between py-[15px] pl-[15px] xl:pl-[21px] xl:pt-[11px] xl:pb-4">
              <h2 className="text-[26px] leading-[39px] tracking-[0.05em] uppercase">
                мониторинг
              </h2>
              <div className="flex flex-col">
                <p className="mb-[20px] xl:mb-[26px] text-lg leading-[22px] xl:leading-[22.2px]">
                  Графики потребления трафика
                </p>
                <p className="text-lg leading-[22px] xl:leading-[22.2px]">
                  Просмотр подключенных к мультироутеру
                  <br className="hidden xl:block" /> сетевых устройств
                </p>
              </div>
            </div>
          </div>

          {/* Карточка 2: Тонкая настройка */}
          <div className="relative overflow-hidden h-[220px] rounded-[8px] border border-[#00E4F0]">
            <Image
              src="/images/mainBlue.png"
              alt=""
              aria-hidden
              fill
              className="object-cover"
            />
            <div className="relative z-10 h-full flex flex-col justify-between pl-[21px] pt-[11px] pb-4">
              <h2 className="text-[19px] xl:text-[26px] xl:leading-[39px] tracking-[0.04em] xl:tracking-[0.05em] uppercase">
                тонкая настройка
              </h2>
              <div className="flex flex-col">
                <p className="mb-[20px] xl:mb-[26px] text-lg leading-[22px] xl:leading-[22.2px]">
                  Настройка тоннелей PPTP, L2TP, GRE, IPIP
                </p>
                <p className="text-lg leading-[22px] xl:leading-[22.2px]">
                  Настройка пробросов портов
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Изображение ПК */}
        <div className="mt-[10px] xl:mt-0 relative w-full h-[310px] sm:h-auto sm:aspect-[793/452] xl:w-[793px]">
          <Image
            src="/images/personalCab/pc.png"
            alt="Интерфейс личного кабинета на ПК"
            fill
            className="object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Кнопка */}
      <div className="flex justify-center mt-[33px] xl:mt-[34px]">
        <ButtonLink href="#try" className="w-[335px] md:w-[334px]">
          Испытать все возможности
        </ButtonLink>
      </div>
    </section>
  );
}
