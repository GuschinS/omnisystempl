const implementationSteps = [
  {
    title: "Dobór urządzeń",
    text: "Najpierw ustalamy typ pojazdów, sposób montażu i dane, które mają być widoczne w systemie: lokalizacja, trasy, paliwo, CAN, temperatura lub praca osprzętu.",
  },
  {
    title: "Konfiguracja konta",
    text: "Przygotowujemy strukturę floty, użytkowników, grupy pojazdów, geostrefy i podstawowe raporty, tak aby system od pierwszego dnia był użyteczny dla firmy.",
  },
  {
    title: "Bieżąca obsługa",
    text: "Po wdrożeniu pomagamy w korektach ustawień, dodawaniu pojazdów i analizie danych, kiedy zmienia się organizacja pracy lub wymagania klienta.",
  },
];

export default function TransportSeo() {
  return (
    <section className="bg-white py-20" aria-labelledby="transport-seo-title">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Monitoring GPS dla firm
            </p>
            <h2 id="transport-seo-title" className="text-3xl font-bold text-primary">
              Monitoring floty, który porządkuje codzienną pracę.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-gray-600">
            <p>
              OMNI System wdraża monitoring GPS pojazdów dla firm działających w
              Polsce: transportu, usług terenowych, serwisu, dystrybucji i firm
              korzystających z maszyn poza siedzibą. System pomaga sprawdzić,
              gdzie są pojazdy, jak przebiegały trasy i które zdarzenia wymagają
              reakcji.
            </p>
            <p>
              Rozwiązanie może obejmować proste lokalizatory GPS, urządzenia z
              odczytem danych CAN, raporty paliwowe, geostrefy, historię pracy
              kierowców oraz dostęp dla kilku osób w firmie. Pracujemy z klientami
              z Gdańska i całej Polski, dobierając zakres wdrożenia do realnego
              sposobu pracy floty.
            </p>
            <p>
              Przy wyborze platformy możemy omówić funkcje Forguard i Wialon:
              lokalizację pojazdów, historię tras, geozony, powiadomienia, raporty
              oraz integracje dopasowane do skali floty.
            </p>
            <a className="inline-flex font-semibold text-accent hover:text-primary" href="/forguard-wialon/">
              Zobacz opis funkcji Forguard i Wialon
            </a>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {implementationSteps.map((step) => (
            <article className="border-l-4 border-accent bg-lightBg p-6" key={step.title}>
              <h3 className="text-xl font-semibold text-primary">{step.title}</h3>
              <p className="mt-3 text-gray-600">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
