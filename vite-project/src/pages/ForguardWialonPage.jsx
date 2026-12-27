import forguardCommands from '../assets/platforms/forguard-commands.webp';
import forguardHistory from '../assets/platforms/forguard-history.webp';
import forguardLocation from '../assets/platforms/forguard-location.webp';
import forguardNotifications from '../assets/platforms/forguard-notifications.webp';
import forguardStatistics from '../assets/platforms/forguard-statistics.webp';
import forguardWeb from '../assets/platforms/forguard-web.webp';
import wialonDashboard from '../assets/platforms/wialon-dashboard.jpg';
import wialonGeofencing from '../assets/platforms/wialon-geofencing.jpg';
import wialonNotification from '../assets/platforms/wialon-notification.jpg';
import wialonReports from '../assets/platforms/wialon-reports.jpg';
import wialonTracking from '../assets/platforms/wialon-tracking.jpg';
import wialonVideo from '../assets/platforms/wialon-video.jpg';

const forguardFeatures = [
  {
    title: "Lokalizacja na mapie",
    text: "Podgląd pozycji pojazdu w czasie rzeczywistym, dostęp do aktualnych danych z lokalizatora oraz szybka ocena, czy obiekt jest w ruchu, stoi lub wymaga reakcji.",
  },
  {
    title: "Historia tras",
    text: "Odtwarzanie przejazdów, analiza punktów trasy, postojów i zdarzeń. Historia pomaga sprawdzić przebieg pracy pojazdu oraz wyjaśnić sytuacje po zakończeniu kursu.",
  },
  {
    title: "Powiadomienia",
    text: "Alerty o ruchu, bezpieczeństwie, geozonach, przekroczeniu prędkości, braku danych z urządzenia lub innych zdarzeniach ważnych dla użytkownika.",
  },
  {
    title: "Geozony i tryb ochrony",
    text: "Wyznaczanie obszarów na mapie oraz monitorowanie wjazdów i wyjazdów. Rozwiązanie może wspierać kontrolę miejsc załadunku, baz, parkingów lub stref pracy.",
  },
  {
    title: "Liczniki serwisowe",
    text: "Kontrola przebiegu i motogodzin, przypomnienia o obsłudze pojazdu oraz lepsze planowanie przeglądów i prac serwisowych.",
  },
  {
    title: "Komendy i konfiguracja",
    text: "W zależności od modelu lokalizatora możliwe jest zdalne wysyłanie komend i zarządzanie wybranymi funkcjami urządzenia.",
  },
];

const wialonFeatures = [
  {
    title: "Monitoring floty",
    text: "Bieżąca lokalizacja pojazdów, status zapłonu, aktualność danych, ślady przejazdów oraz przegląd pracy floty z poziomu panelu www i aplikacji mobilnej.",
  },
  {
    title: "Raporty i analityka",
    text: "Raporty tras, postojów, przebiegu, paliwa, stylu jazdy, naruszeń oraz zdarzeń operacyjnych. Dane można wykorzystywać do kontroli kosztów i organizacji pracy.",
  },
  {
    title: "Czujniki i CAN",
    text: "Odczyt danych z lokalizatorów, wejść, czujników, magistrali CAN i innych parametrów technicznych, jeśli obsługuje je wybrany sprzęt.",
  },
  {
    title: "Geofencing",
    text: "Tworzenie stref na mapie, automatyczne alerty, raportowanie wjazdów i wyjazdów oraz wykorzystanie geozon w procesach logistycznych.",
  },
  {
    title: "Styl jazdy kierowców",
    text: "Analiza prędkości, gwałtownych manewrów, hamowań, przyspieszeń i innych zdarzeń, które mogą wpływać na bezpieczeństwo oraz koszty eksploatacji.",
  },
  {
    title: "Integracje i API",
    text: "Możliwość łączenia telematyki z systemami firmowymi, narzędziami raportowymi, ERP, BI lub rozwiązaniami tworzonymi pod konkretny proces.",
  },
];

const forguardScreens = [
  {
    title: "Mapa i lokalizacja",
    text: "Widok pojazdu na mapie, szybka ocena pozycji i statusu obiektu.",
    image: forguardLocation,
    width: 1082,
    height: 1189,
  },
  {
    title: "Powiadomienia",
    text: "Alerty o zdarzeniach istotnych dla użytkownika i bezpieczeństwa pojazdu.",
    image: forguardNotifications,
    width: 1082,
    height: 1189,
  },
  {
    title: "Historia przejazdów",
    text: "Odtwarzanie trasy, analiza postojów i przebiegu pracy pojazdu.",
    image: forguardHistory,
    width: 1082,
    height: 1189,
  },
  {
    title: "Statystyki",
    text: "Podsumowania wykorzystania pojazdu i podstawowe dane o aktywności.",
    image: forguardStatistics,
    width: 1082,
    height: 1189,
  },
  {
    title: "Komendy",
    text: "Obsługa wybranych komend urządzenia, zależnie od modelu lokalizatora.",
    image: forguardCommands,
    width: 1082,
    height: 1189,
  },
  {
    title: "Aplikacja web",
    text: "Panel webowy dla obsługi monitoringu i pracy z klientami końcowymi.",
    image: forguardWeb,
    width: 800,
    height: 745,
  },
];

const wialonScreens = [
  {
    title: "Tracking floty",
    text: "Widok pojazdów, statusów i danych lokalizacyjnych w panelu Wialon.",
    image: wialonTracking,
    width: 1100,
    height: 653,
  },
  {
    title: "Dashboard",
    text: "Przegląd danych operacyjnych, wskaźników i pracy floty.",
    image: wialonDashboard,
    width: 1100,
    height: 653,
  },
  {
    title: "Powiadomienia",
    text: "Reguły i alerty dla zdarzeń, które wymagają reakcji operatora.",
    image: wialonNotification,
    width: 1100,
    height: 663,
  },
  {
    title: "Raporty",
    text: "Raportowanie tras, postojów, naruszeń i danych z floty.",
    image: wialonReports,
    width: 1100,
    height: 663,
  },
  {
    title: "Geofencing",
    text: "Strefy na mapie, kontrola wjazdów i wyjazdów oraz raporty geozon.",
    image: wialonGeofencing,
    width: 1100,
    height: 653,
  },
  {
    title: "Wideo i zdarzenia",
    text: "Scenariusze łączące monitoring GPS z materiałem wideo i analizą zdarzeń.",
    image: wialonVideo,
    width: 1100,
    height: 653,
  },
];

const comparisonRows = [
  {
    label: "Typ wdrożenia",
    forguard: "Szybkie uruchomienie monitoringu dla pojazdów, klientów indywidualnych, małych flot i usług dealerskich.",
    wialon: "Rozbudowane projekty flotowe, telematyka dla firm, integracje i obsługa wielu scenariuszy branżowych.",
  },
  {
    label: "Użytkownik końcowy",
    forguard: "Właściciel pojazdu, mała firma, wypożyczalnia, taxi, serwis lub dealer GPS.",
    wialon: "Firma transportowa, dystrybucja, serwis terenowy, flota specjalistyczna, operator telematyczny.",
  },
  {
    label: "Zakres funkcji",
    forguard: "Mapa, historia, powiadomienia, geozony, statystyki, komendy, liczniki serwisowe, opcje white-label.",
    wialon: "Zaawansowane raporty, czujniki, CAN, paliwo, zachowanie kierowców, geofencing, API, marketplace i integracje.",
  },
  {
    label: "Kiedy wybrać",
    forguard: "Gdy liczy się prostota obsługi, szybkie konto dla klienta i czytelna aplikacja mobilna.",
    wialon: "Gdy potrzebne są szczegółowe raporty, integracje, większa elastyczność i szeroka obsługa sprzętu GPS.",
  },
];

export default function ForguardWialonPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section id="home" className="bg-primary text-white">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
              Platformy GPS
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Forguard i Wialon dla monitoringu GPS pojazdów i flot.
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-blue-50 md:text-xl">
              OMNI System pomaga dobrać platformę do sposobu pracy firmy:
              od prostego podglądu pojazdów w aplikacji, po rozbudowane raporty,
              geozony, czujniki, analizę kierowców i integracje z systemami biznesowymi.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="btn-primary text-center" href="#porownanie">
                Porównaj rozwiązania
              </a>
              <a
                className="rounded border border-white px-4 py-2 text-center font-semibold text-white transition-colors hover:bg-white hover:text-primary"
                href="https://sklep.osgps.pl/subskrypcja-sim/"
                target="_blank" rel="noopener noreferrer"
              >
                Lokalizator z SIM i subskrypcją
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="intro-title">
        <div className="container mx-auto px-4">
          <div className="grid gap-10">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
                Dobór systemu
              </p>
              <h2 id="intro-title" className="text-3xl font-bold text-primary">
                Dwie platformy, różne potrzeby operacyjne.
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-8 text-gray-600">
              <p>
                Forguard, rozwijany w ekosystemie GPS-Trace, jest wygodnym
                rozwiązaniem do monitoringu pojazdów z naciskiem na prostą obsługę,
                aplikację mobilną, powiadomienia oraz narzędzia dla dealerów i
                usługodawców GPS.
              </p>
              <p>
                Wialon to rozbudowana platforma telematyczna dla projektów flotowych:
                od lokalizacji i historii tras, przez raporty, paliwo, CAN i czujniki,
                po integracje, API, zachowanie kierowców i rozwiązania dla wielu branż.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightBg py-20" aria-labelledby="forguard-title">
        <div className="container mx-auto px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Forguard
            </p>
            <h2 id="forguard-title" className="text-3xl font-bold text-primary">
              Funkcje Forguard dla pojazdów, małych flot i usług GPS.
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Forguard sprawdza się tam, gdzie użytkownik potrzebuje czytelnej mapy,
              szybkich powiadomień, historii przejazdów i aplikacji, którą łatwo
              przekazać klientowi końcowemu.
            </p>
            <a
              className="mt-5 inline-block font-semibold text-primary underline"
              href="https://demo-forguard.gps-trace.com/units/all"
              target="_blank" rel="noopener noreferrer"
            >
              Wypróbuj demo Forguard
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {forguardFeatures.map((feature) => (
              <article className="rounded-lg bg-white p-6 shadow-card" key={feature.title}>
                <h3 className="text-xl font-semibold text-primary">{feature.title}</h3>
                <p className="mt-3 text-gray-600">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="forguard-screens-title">
        <div className="container mx-auto px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Forguard w praktyce
            </p>
            <h2 id="forguard-screens-title" className="text-3xl font-bold text-primary">
              Widoki aplikacji web i mobile.
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Poniższe ekrany pokazują typowe obszary pracy: mapę, historię,
              powiadomienia, statystyki, komendy i panel webowy.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {forguardScreens.map((screen) => (
              <figure className="overflow-hidden rounded-lg border border-gray-200 bg-lightBg shadow-card" key={screen.title}>
                <img
                  src={screen.image}
                  alt={`Forguard - ${screen.title}`}
                  width={screen.width}
                  height={screen.height}
                  loading="lazy"
                  decoding="async"
                  className="h-80 w-full object-contain p-4"
                />
                <figcaption className="border-t border-gray-200 bg-white p-5">
                  <h3 className="text-xl font-semibold text-primary">{screen.title}</h3>
                  <p className="mt-2 text-gray-600">{screen.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="wialon-title">
        <div className="container mx-auto px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Wialon
            </p>
            <h2 id="wialon-title" className="text-3xl font-bold text-primary">
              Funkcje Wialon dla firmowych flot i zaawansowanej telematyki.
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Wialon daje większą elastyczność w projektach, w których monitoring GPS
              ma być częścią szerszej kontroli transportu, kosztów, stylu jazdy,
              paliwa, danych technicznych i integracji z procesami firmy.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {wialonFeatures.map((feature) => (
              <article className="rounded-lg border border-gray-200 bg-white p-6" key={feature.title}>
                <h3 className="text-xl font-semibold text-primary">{feature.title}</h3>
                <p className="mt-3 text-gray-600">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lightBg py-20" aria-labelledby="wialon-screens-title">
        <div className="container mx-auto px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Wialon w praktyce
            </p>
            <h2 id="wialon-screens-title" className="text-3xl font-bold text-primary">
              Widoki panelu webowego i funkcji flotowych.
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Ekrany pokazują obszary przydatne w większych wdrożeniach: tracking,
              dashboard, powiadomienia, raporty, geozony oraz wideo.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {wialonScreens.map((screen) => (
              <figure className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-card" key={screen.title}>
                <img
                  src={screen.image}
                  alt={`Wialon - ${screen.title}`}
                  width={screen.width}
                  height={screen.height}
                  loading="lazy"
                  decoding="async"
                  className="h-72 w-full object-contain p-4"
                />
                <figcaption className="border-t border-gray-200 bg-white p-5">
                  <h3 className="text-xl font-semibold text-primary">{screen.title}</h3>
                  <p className="mt-2 text-gray-600">{screen.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="porownanie" className="bg-lightBg py-20" aria-labelledby="comparison-title">
        <div className="container mx-auto px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Porównanie
            </p>
            <h2 id="comparison-title" className="text-3xl font-bold text-primary">
              Forguard czy Wialon: jak dobrać platformę.
            </h2>
          </div>
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-card">
            {comparisonRows.map((row) => (
              <div className="grid gap-0 border-b border-gray-200 last:border-b-0" key={row.label}>
                <div className="bg-primary p-5 font-semibold text-white lg:bg-lightBg lg:text-primary">
                  {row.label}
                </div>
                <div className="p-5">
                  <h3 className="mb-2 font-semibold text-primary">Forguard</h3>
                  <p className="text-gray-600">{row.forguard}</p>
                </div>
                <div className="border-t border-gray-200 p-5 lg:border-l lg:border-t-0">
                  <h3 className="mb-2 font-semibold text-primary">Wialon</h3>
                  <p className="text-gray-600">{row.wialon}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="implementation-title">
        <div className="container mx-auto px-4">
          <div className="grid gap-8">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
                Wdrożenie
              </p>
              <h2 id="implementation-title" className="text-3xl font-bold text-primary">
                Jak wygląda uruchomienie monitoringu GPS.
              </h2>
            </div>
            <div className="space-y-4 text-lg leading-8 text-gray-600">
              <p>
                Dobór platformy zaczyna się od celu: czy ważniejsza jest prosta
                aplikacja dla użytkownika, szczegółowa kontrola floty, raportowanie,
                obsługa czujników, komendy, paliwo, CAN czy integracja z innym systemem.
              </p>
              <p>
                Następnie dobieramy urządzenia GPS, sposób montażu, zakres danych,
                strukturę kont, alerty, geozony i raporty. Dzięki temu system nie jest
                tylko mapą z punktami, ale narzędziem dopasowanym do codziennej pracy.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a className="btn-primary text-center" href="https://sklep.osgps.pl/subskrypcja-sim/" target="_blank" rel="noopener noreferrer">
                  Wybierz lokalizator z subskrypcją
                </a>
                <a
                  className="rounded border border-primary px-4 py-2 text-center font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                  href="https://sklep.osgps.pl/"
                  target="_blank" rel="noopener noreferrer"
                >
                  Przejdź do sklepu GPS
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightBg py-20" aria-labelledby="sources-title">
        <div className="container mx-auto px-4">
          <div className="grid gap-8">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
                Dokumentacja
              </p>
              <h2 id="sources-title" className="text-3xl font-bold text-primary">
                Oficjalne informacje o platformach.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <a
                className="rounded-lg bg-white p-6 shadow-card transition-shadow hover:shadow-hover"
                href="https://forguard.gurtam.space/docs/pl/intro"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3 className="text-xl font-semibold text-primary">Forguard / GPS-Trace</h3>
                <p className="mt-3 text-gray-600">
                  Oficjalny opis funkcji Forguard, planów, aplikacji i narzędzi
                  dla usług monitoringu GPS.
                </p>
              </a>
              <a
                className="rounded-lg bg-white p-6 shadow-card transition-shadow hover:shadow-hover"
                href="https://wialon.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3 className="text-xl font-semibold text-primary">Wialon</h3>
                <p className="mt-3 text-gray-600">
                  Oficjalny opis platformy Wialon, funkcji flotowych, integracji,
                  geozon, raportów i obsługi urządzeń GPS.
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="kontakt" className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Potrzebujesz dobrać platformę GPS?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-50">
            Napisz, ile pojazdów lub urządzeń chcesz monitorować, jakie dane są ważne
            i czy system ma służyć jednej firmie, wielu klientom czy wydarzeniom.
          </p>
          <a className="btn-primary mt-8 inline-flex" href="/#contact">
            Skontaktuj się z OMNI System
          </a>
        </div>
      </section>
    </main>
  );
}
