export function DesktopLegend() {
  return (
    <div className="mt-[42px] hidden md:flex justify-center items-center text-lg leading-[19px] gap-[61px]">
      <LegendItem color="#FF4C00" label="Наши клиенты" />
      <LegendItem color="white" label="Отделы продаж" />
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <rect width="10" height="10" fill={color} transform="rotate(45 0 0)" />
      </svg>
      <h2>{label}</h2>
    </div>
  );
}
