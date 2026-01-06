"use client";
import { IMaskInput } from "react-imask";

interface ContactsInputsProps {
  phone: string;
  tg: string;
  setPhone: (value: string) => void;
  setTg: (value: string) => void;
  contactsSwapped: boolean;
  isDesktop: boolean;
  inputClasses: string;
}

export function ContactsInputs({
  phone,
  tg,
  setPhone,
  setTg,
  contactsSwapped,
  isDesktop,
  inputClasses,
}: ContactsInputsProps) {
  const normalizeTg = (value: string) => {
    let v = value;
    if (!v.startsWith("@")) v = "@" + v;
    v = v.replace(/[^@a-zA-Z0-9_]/g, "");
    v = "@" + v.slice(1).replace(/@/g, "");
    return v;
  };

  return contactsSwapped ? (
    <>
      <input
        type="text"
        placeholder="Ваш ник в tg"
        value={tg}
        onChange={(e) => setTg(normalizeTg(e.target.value))}
        className={`${inputClasses} border-[#00E4F0]`}
      />
      <IMaskInput
        mask="+{7} (000) 000-00-00"
        value={phone}
        onAccept={(value: string) => setPhone(value)}
        placeholder="или телефон"
        className={`${inputClasses} border-[#00E4F0]`}
      />
    </>
  ) : (
    <>
      <IMaskInput
        mask="+{7} (000) 000-00-00"
        value={phone}
        onAccept={(value: string) => setPhone(value)}
        placeholder={
          isDesktop
            ? "+7 (___) ___-__-__ *"
            : "Ваш телефон +7 (___) ___-__-__ *"
        }
        className={`${inputClasses} border-[#00E4F0]`}
      />
      <input
        type="text"
        placeholder="Ваш ник в tg"
        value={tg}
        onChange={(e) => setTg(normalizeTg(e.target.value))}
        className={`${inputClasses} border-[#00E4F0]`}
      />
    </>
  );
}
