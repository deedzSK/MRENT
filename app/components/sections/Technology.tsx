import Image from "next/image";
import ButtonLink from "@/app/components/ui/ButtonLink";

export default function Technology() {
  return (
    <section className="pt-[61px]">
      <h1 className="hidden md:block text-[32px] leading-[39px] tracking-[0.05em] uppercase">
        технология
      </h1>
      <div
        className="mt-[30px] flex flex-col xl:flex-row pt-0 ms:pt-[30px] gap-3 relative
                   "
      >
        <div className="relative w-full h-[220px] sm:h-[350px] lg:h-[500px] xl:w-[843px] xl:h-[308px]">
          <Image
            src="/images/technology/technologyRouter.png"
            alt="Роутер"
            fill
            sizes="(max-width: 1280px) 100vw, 843px"
            className="object-cover rounded-lg"
          />
        </div>

        <div
          className="relative overflow-hidden rounded-[8px] border border-[#FF4C00]
                     h-[310px] w-full md:h-[250px] lg:h-[230px] xl:w-[613px] xl:h-[308px]"
        >
          <Image
            src="/images/mainRed.png"
            alt="Фон"
            aria-hidden
            fill
            className="object-cover"
          />
          <div
            className="absolute inset-0 px-[15px] pt-[15px] pb-[19px]
                          sm:pt-[14px] sm:pb-[20px] flex flex-col justify-between"
          >
            {/* мобла */}
            <p className="block sm:hidden text-lg leading-[22px]">
              Прокачайте свой интернет с высокоскоростными технологиями mrnet.
              Наш мультироутер суммирует несколько каналов связи в один,
              значительно повышая устойчивость и скорость соединения!
            </p>

            {/* таблетка */}
            <p className="hidden sm:block xl:hidden text-[20px] leading-[26px] max-w-[460px]">
              Прокачайте свой интернет с высокоскоростными технологиями mrnet.
              Наш мультироутер суммирует несколько каналов связи в один
              (технология бондинг), значительно повышая устойчивость и скорость
              соединения!
            </p>

            {/* декстоп */}
            <p className="hidden xl:block pb-[20px] text-[24px] leading-[30px]">
              Прокачайте свой интернет
              <br />
              с высокоскоростными технологиями mrnet.
              <br />
              Наш мультироутер суммирует несколько
              <br />
              каналов связи в один (технология бондинг),
              <br />
              значительно повышая устойчивость
              <br />и скорость соединения!
            </p>

            <div className="flex justify-center sm:justify-start">
              <ButtonLink href="#info">
                <span className="block sm:hidden">о технологии</span>
                <span className="hidden sm:block">узнать больше</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
