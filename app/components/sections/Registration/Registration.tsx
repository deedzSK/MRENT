"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import ButtonGradient from "@/app/components/ui/ButtonGradient";
import { ContactsInputs } from "./ContactsInputs";
import { ConsentCheckbox } from "./ConsentCheckbox";
import { SubmitButton } from "./SubmitButton";

const inputClasses = `w-full rounded-[30px] border px-[26px] sm:px-[29px] py-[13px] text-[15px] sm:text-lg 
  leading-[20px] sm:leading-[22.2px] placeholder:text-[#B0B0B0] outline-none focus:ring-2 
  focus:ring-[#00E4F0]/50 focus:border-[#00E4F0] bg-black`;

export default function Registration() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tg, setTg] = useState("");
  const [consent, setConsent] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [contactsSwapped, setContactsSwapped] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    consent?: string;
    contacts?: string;
  }>({});

  const normalizeTg = (value: string) => {
    let v = value;

    // если нет @ — добавляем
    if (!v.startsWith("@")) {
      v = "@" + v;
    }

    // оставляем только допустимые символы
    v = v.replace(/[^@a-zA-Z0-9_]/g, "");

    // @ только один и только в начале
    v = "@" + v.slice(1).replace(/@/g, "");

    return v;
  };

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        setIsDesktop(window.innerWidth >= 768);
      }
    };

    handleResize(); // начальная установка
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const phoneDigits = phone.replace(/\D/g, "");
  const hasPhone = phoneDigits.length === 11;
  const hasTg = tg.trim().length > 0;

  const contactsError = !!errors.contacts && !hasPhone && !hasTg;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: typeof errors = {};

    if (!name.trim()) newErrors.name = "Это поле обязательно";

    if (!hasPhone && !hasTg) {
      newErrors.contacts = "Выберите удобный способ связи";
      setContactsSwapped(true); // фиксируем перестановку
    } else {
      setContactsSwapped(false); // сбрасываем, если всё ок
    }

    if (!consent) newErrors.consent = "Необходимо согласие";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSuccess(true);
    }
  };

  return (
    <section className="mt-[53px] xl:mt-[103px] flex flex-col xl:flex-row gap-[9px] xl:gap-3">
      {/* Левая часть */}
      <div className="relative h-[220px] xl:h-[493px] xl:flex-1 overflow-hidden rounded-[8px]">
        <Image
          src="/images/register/gradientBack.png"
          alt="Фон"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 pt-[13px] pl-3.5 pr-[15px] md:pt-2.5 md:pl-[21px]">
          <h1
            className="font-medium text-[19px] md:text-[32px] text-black leading-[25px]
           md:leading-[40px] tracking-[0.04em] uppercase"
          >
            Хотите узнать
            <br className="hidden xl:block" /> больше,
            <br className="hidden xl:block" /> рассчитать
            <br className="hidden xl:block" /> стоимость
            <br className="hidden xl:block" /> или забрать
            <br className="hidden xl:block" /> устройство
            <br className="hidden xl:block" /> на бесплатный
            <br className="hidden xl:block" /> тест?
          </h1>
        </div>
      </div>

      {/* Правая часть */}
      <div className="w-full xl:w-[909px] relative xl:flex-2 overflow-hidden rounded-[8px] border border-[#00E4F0]">
        <Image
          src="/images/mainBlue.png"
          alt="Фон"
          fill
          className="object-cover"
        />

        <form
          onSubmit={handleSubmit}
          className="h-[649px] md:h-[493px] relative inset-0 pt-3.5 pb-[25px] pl-3.5 pr-3.5
          md:pt-6 md:pb-8 md:pl-[41px] md:pr-10.5"
        >
          {isSuccess ? (
            /* SUCCESS состояние */
            <div>
              <h1 className="text-[24px] leading-[32px] tracking-[0.05em] uppercase">
                Спасибо за заявку! Наши менеджеры уже взяли её в работу и скоро
                свяжутся с вами.
              </h1>
            </div>
          ) : (
            /* форма */
            <>
              <div className="flex flex-col justify-between h-full">
                <div>
                  <h1
                    className="mb-[19px] md:mb-4.5 xl:mb-[23px] text-[19px] xl:text-[20px] leading-[25px]
              xl:leading-8 tracking-[0.04em] xl:tracking-[0.05em] uppercase"
                  >
                    Услуга доступна только для юридических лиц
                  </h1>

                  {/* Имя */}
                  <input
                    type="text"
                    placeholder={
                      errors.name
                        ? "Это поле обязательно для заполнения"
                        : "Ваше имя *"
                    }
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name && e.target.value.trim()) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    className={`${inputClasses} ${
                      errors.name
                        ? "border-[#FF4C00] placeholder:text-[#B0B0B0]"
                        : "border-[#00E4F0]"
                    }`}
                  />

                  <h2 className="mt-[15px] md:mt-4 mb-[23px] ml-[29px] text-[16px] md:text-[18px] leading-[19px]">
                    {errors.contacts
                      ? "Выберите удобный способ связи"
                      : "Оставьте ваши контакты"}
                  </h2>

                  <div className="flex flex-col gap-3 md:gap-2.5">
                    <ContactsInputs
                      phone={phone}
                      tg={tg}
                      setPhone={setPhone}
                      setTg={setTg}
                      contactsSwapped={contactsSwapped}
                      isDesktop={isDesktop}
                      inputClasses={inputClasses}
                    />

                    <ConsentCheckbox
                      consent={consent}
                      setConsent={setConsent}
                      hasError={!!errors.consent}
                    />
                  </div>
                  <div
                    className={`ml-5 mt-[27px] sm:mt-2.5 text-[12px] leading-[19px] ${
                      Object.keys(errors).length > 0
                        ? "text-[#FF4C00]"
                        : "text-[#B0B0B0]"
                    }`}
                  >
                    {Object.keys(errors).length > 0 ? (
                      <p className="text-[16px] leading-[20px]">
                        Пожалуйста, попробуйте ещё раз!
                        <br className="sm:hidden" />
                        Не все поля формы заполнены корректно.
                      </p>
                    ) : (
                      <span>* Поля, обязательные для заполнения</span>
                    )}
                  </div>
                </div>
                <SubmitButton
                  isSuccess={isSuccess}
                  hasErrors={Object.keys(errors).length > 0}
                />
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
