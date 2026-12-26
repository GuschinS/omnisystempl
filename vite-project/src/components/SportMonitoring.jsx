// src/components/SportMonitoring.jsx
const sportUses = [
  "zawody terenowe, biegi, rajdy i wydarzenia outdoorowe",
  "podgląd pozycji uczestników na mapie live",
  "link dla organizatora, zawodników, widzów i mediów",
  "historia trasy po zakończeniu wydarzenia",
];

export default function SportMonitoring() {
  return (
    <section id="sport-monitoring" className="bg-white py-20">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Monitoring wydarzeń sportowych
          </p>
          <h2 className="text-3xl font-bold text-primary">
            Tracking dla organizatorów, uczestników i widzów.
          </h2>
          <p className="mt-5 text-lg text-gray-600">
            Przygotowujemy monitoring GPS dla wydarzeń, w których ważna jest
            widoczna na żywo pozycja uczestników, bezpieczna koordynacja zespołu
            i proste udostępnienie przebiegu wydarzenia online.
          </p>
          <a
            className="btn-primary mt-8 inline-flex"
            href="https://sport.osgps.pl/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Przejdź do strony monitoringu sportowego
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {sportUses.map((item) => (
            <div className="rounded-lg border border-gray-200 bg-lightBg p-5" key={item}>
              <span className="mb-4 block h-1 w-12 rounded bg-accent" />
              <p className="font-medium text-primary">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
