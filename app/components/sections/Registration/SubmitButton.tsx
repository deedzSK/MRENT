"use client";
import ButtonGradient from "@/app/components/ui/ButtonGradient";

interface SubmitButtonProps {
  isSuccess: boolean;
  hasErrors: boolean;
}

export function SubmitButton({ isSuccess }: SubmitButtonProps) {
  return isSuccess ? (
    <div>
      <h1 className="text-[24px] leading-[32px] tracking-[0.05em] uppercase">
        Спасибо за заявку! Наши менеджеры уже взяли её в работу и скоро свяжутся
        с вами.
      </h1>
    </div>
  ) : (
    <div className="flex justify-center sm:justify-start mt-4">
      <ButtonGradient className="w-[305px] sm:w-[334px]">
        Начать!
      </ButtonGradient>
    </div>
  );
}
