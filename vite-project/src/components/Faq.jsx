// src/components/Faq.jsx
export default function Faq() {
  return (
    <section id="faq" className="py-20 bg-lightBg">
      <div className="container mx-auto px-4">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            FAQ
          </p>
          <h2 className="text-3xl font-bold text-primary">
            Najczęstsze pytania o monitoring transportu.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Odpowiedzi dotyczą wdrożeń dla pojazdów, maszyn i firmowych flot.
          </p>
        </div>
        <div className="max-w-3xl space-y-4">
          <details className="rounded-lg border border-gray-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none gap-3 text-lg font-semibold text-primary">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>Czy można zainstalować system monitoringu na pojeździe lub urządzeniu innym niż samochód?</span>
            </summary>
            <p className="mt-3 pl-5 text-gray-600">
              Tak, można podłączyć do każdego urządzenia posiadającego własne źródło zasilania o napięciu od 8 do 30 V. Istnieją również modele terminali pracujące przy napięciu do 89 V.
            </p>
          </details>

          <details className="rounded-lg border border-gray-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none gap-3 text-lg font-semibold text-primary">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>Jak długo przechowywana jest historia przejazdów?</span>
            </summary>
            <p className="mt-3 pl-5 text-gray-600">
              Dane są przechowywane na serwerze monitoringu przez 1 rok.
            </p>
          </details>

          <details className="rounded-lg border border-gray-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none gap-3 text-lg font-semibold text-primary">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>Czy urządzenie zabezpieczy mój samochód przed kradzieżą?</span>
            </summary>
            <p className="mt-3 pl-5 text-gray-600">
              Urządzenie GPS nie zastępuje pełnego systemu antykradzieżowego.
              Może jednak wspierać ochronę pojazdu jako dodatkowe źródło
              informacji o lokalizacji. W zależności od modelu możliwa jest
              praca według harmonogramu i okresowe przesyłanie pozycji na serwer.
            </p>
          </details>

          <details className="rounded-lg border border-gray-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none gap-3 text-lg font-semibold text-primary">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>Czy mogę przenieść urządzenie do innego samochodu przy sprzedaży obecnego?</span>
            </summary>
            <p className="mt-3 pl-5 text-gray-600">
              Oczywiście, taka możliwość istnieje. Po prostu przenieś urządzenie do innego samochodu i zmień nazwę pojazdu w systemie monitoringu. Możesz też skontaktować się z nami, aby uzyskać pomoc.
            </p>
          </details>

          <details className="rounded-lg border border-gray-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none gap-3 text-lg font-semibold text-primary">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>Czy urządzenia są wodoodporne?</span>
            </summary>
            <p className="mt-3 pl-5 text-gray-600">
              Istnieją modele terminali z ochroną IP68.
            </p>
          </details>

          <details className="rounded-lg border border-gray-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none gap-3 text-lg font-semibold text-primary">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>Ile urządzeń/pojazdów mogę mieć na jednym koncie?</span>
            </summary>
            <p className="mt-3 pl-5 text-gray-600">
              Konto może obsługiwać wiele pojazdów i urządzeń na jednej mapie.
              Zakres konfiguracji dobieramy do wielkości floty oraz sposobu pracy
              firmy.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
