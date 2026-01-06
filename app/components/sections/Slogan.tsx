import Image from "next/image";

const titleClass =
  "mb-[21px] ms:mb-[31px] text-2xl ms:text-[32px] leading-8 ms:leading-[39px] tracking-[0.05em] uppercase";

export default function Slogan() {
  return (
    <section className="mt-[43px] lg:mt-[53px] ms:pt-[61px] lg:flex gap-3">
      <div className="flex-1">
        <h2 className={titleClass}>не балансируем</h2>
        <div className="relative w-full aspect-[3/2]">
          <Image
            src="/images/slogan/oldTrain.png"
            alt="Старый Поезд"
            fill
            className="object-cover"
          />
        </div>
      </div>
      <div className="flex-1 mt-[43px] lg:mt-0">
        <h2 className={titleClass}>а суммируем</h2>
        <div className="relative w-full aspect-[3/2]">
          <Image
            src="/images/slogan/newTrain.png"
            alt="Новый Поезд"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
