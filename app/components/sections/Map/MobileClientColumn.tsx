import { Light } from "./types";

interface MobileClientColumnProps {
  lights: (Light & { city: NonNullable<Light["city"]> })[];
}

export function MobileClientColumn({ lights }: MobileClientColumnProps) {
  return (
    <div className="flex flex-col gap-3">
      {lights.map((light) => (
        <div
          key={light.city.id}
          className="flex items-start gap-[11px] leading-5.5"
        >
          <span className="mt-1 flex-shrink-0 flex items-center justify-center bg-[#00E4F0] w-[15px] h-[15px] text-[12px] text-black">
            {light.city.id}
          </span>
          <span className="text-[14px] leading-5.5 capitalize">
            {light.city.name}
            <br />
            {light.city.people}
          </span>
        </div>
      ))}
    </div>
  );
}
