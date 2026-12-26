const serviceAreas = [
  "Gdańsk i Trójmiasto",
  "firmy transportowe w Polsce",
  "serwis i dystrybucja",
  "organizatorzy wydarzeń sportowych",
];

export default function LocalSeo() {
  return (
    <section className="bg-lightBg py-20" aria-labelledby="local-seo-title">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Polska i Gdańsk
            </p>
            <h2 id="local-seo-title" className="text-3xl font-bold text-primary">
              Monitoring GPS dla firm działających lokalnie i w trasie.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-gray-600">
            <p>
              OMNI System ma siedzibę w Gdańsku i obsługuje klientów w całej
              Polsce. Wdrożenia obejmują zarówno pojazdy poruszające się lokalnie
              po Trójmieście, jak i floty pracujące na trasach krajowych oraz
              europejskich.
            </p>
            <p>
              Pomagamy dobrać zakres monitoringu GPS do sposobu pracy firmy:
              od prostego podglądu pozycji pojazdów, przez raporty tras i geostrefy,
              po analizę danych z floty, maszyn lub wydarzeń sportowych.
            </p>
          </div>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-4">
          {serviceAreas.map((area) => (
            <li className="border-l-4 border-accent bg-white p-5 font-semibold text-primary" key={area}>
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
