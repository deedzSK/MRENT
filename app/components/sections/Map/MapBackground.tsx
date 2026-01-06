export function MapBackground() {
  return (
    <>
      <img
        src="/images/mapRussia.png"
        alt="Фон"
        className="object-cover w-full h-auto hidden sm:block"
      />
      <img
        src="/images/mapRussiaMini.png"
        alt="Фон"
        className="object-cover w-full h-auto block sm:hidden"
      />
    </>
  );
}
