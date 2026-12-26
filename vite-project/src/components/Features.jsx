// src/components/Features.jsx
const transportFeatures = [
  {
    title: "Monitoring 24/7",
    text: "Dostęp do informacji o wszystkich obiektach z dowolnego urządzenia z internetem. Historia danych jest przechowywana przez 12 miesięcy.",
  },
  {
    title: "Lokalizacja pojazdów",
    text: "System śledzi, rejestruje i analizuje lokalizację pojazdu, trasy na mapie, prędkość jazdy i czas trwania kursu.",
  },
  {
    title: "Geostrefy i trasy",
    text: "Kontrola wjazdów, postojów, przestrzegania wyznaczonej trasy oraz ograniczeń prędkości w określonych lokalizacjach.",
  },
  {
    title: "Raporty",
    text: "Szerokie filtrowanie pozwala tworzyć raporty w kilka kliknięć, zapisywać wyniki do pliku i wysyłać raporty według harmonogramu.",
  },
  {
    title: "Parametry silnika",
    text: "Po podłączeniu do magistrali CAN można monitorować obroty silnika, temperaturę, poziom oleju i poziom paliwa.",
  },
  {
    title: "Zużycie paliwa",
    text: "Kontrola zużycia paliwa, tankowań, opróżnień zbiornika oraz ogólnego bilansu paliwowego firmy.",
  },
  {
    title: "Dodatkowy sprzęt",
    text: "Obsługa agregatów chłodniczych, systemów ważenia, TPMS, generatorów prądu i innych parametrów zależnych od pojazdu.",
  },
  {
    title: "Tryb prywatny i służbowy",
    text: "Podział przejazdów według godzin pracy lub ręcznego oznaczania pomaga kontrolować koszty i uporządkować rozliczenia.",
  },
  {
    title: "Praca kierowców",
    text: "Analiza stylu jazdy, prędkości, hamowań, przyspieszeń, manewrów niebezpiecznych i naruszeń przepisów.",
  },
  {
    title: "Zasięg w Europie",
    text: "W zależności od konfiguracji urządzenia mogą pracować na terenie Unii Europejskiej, Wielkiej Brytanii i Norwegii bez dodatkowych formalności po stronie użytkownika.",
  },
  {
    title: "Powiadomienia",
    text: "System przypomina o przeglądach, konserwacjach i nadchodzących zdarzeniach, kiedy bieżące dane wymagają reakcji.",
  },
  {
    title: "Dostęp dla zespołu",
    text: "Administrator może tworzyć konta użytkowników i przypisywać pracownikom lub liderom grup wybrane pojazdy.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-lightBg py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Monitoring transportu
          </p>
          <h2 className="text-3xl font-bold text-primary">
            GPS dla flot, pojazdów i maszyn firmowych.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Kompleksowe rozwiązania GPS pomagają zwiększyć efektywność,
            automatyzować procesy i optymalizować koszty transportu.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {transportFeatures.map((feature) => (
            <article className="rounded-lg bg-white p-6 shadow-card" key={feature.title}>
              <h3 className="text-xl font-semibold text-primary">{feature.title}</h3>
              <p className="mt-3 text-gray-600">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
