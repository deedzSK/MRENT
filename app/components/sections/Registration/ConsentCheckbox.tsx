"use client";

interface ConsentCheckboxProps {
  consent: boolean;
  setConsent: (value: boolean) => void;
  hasError: boolean;
}

export function ConsentCheckbox({
  consent,
  setConsent,
  hasError,
}: ConsentCheckboxProps) {
  return (
    <label className="mt-[18px] flex gap-[9px] cursor-pointer items-start">
      <div
        className={`w-[17px] h-[17px] sm:w-5 sm:h-5 mt-[7px] sm:mt-[1px]
        flex-shrink-0 flex items-center justify-center border border-[#00E4F0]`}
      >
        <input
          type="checkbox"
          className="hidden peer"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <div className="w-2.5 h-2.5 sm:w-[9px] sm:h-[9px] bg-[#00E4F0] hidden peer-checked:block" />
      </div>

      <h3
        className={`text-[12px] leading-4 sm:leading-[19px] ${
          hasError ? "text-[#FF4C00]" : "text-[#B0B0B0]"
        }`}
      >
        Я даю <span className="underline">согласие</span>{" "}
        <span className="inline md:hidden">
          (активная ссылка <br className="block sm:hidden" /> на согласие,
          отдельный файл в документах)
        </span>
        <br className="block sm:hidden" />
        на обработку моих персональных данных <br className="block sm:hidden" />
        в форме обращения на странице сайта. Ознакомиться с условиями{" "}
        <br className="hidden xl:block" />
        <span className="underline">
          Политики обработки персональных данных{" "}
          <br className="block sm:hidden" /> ООО «НЬЮКОМ ДИСТРИБЬЮШН»
        </span>
      </h3>
    </label>
  );
}
