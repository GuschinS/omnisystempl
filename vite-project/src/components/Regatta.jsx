// src/components/Regatta.jsx
const regattaFeatures = [
  {
    title: "Pozycje jednostek",
    text: "Prezentacja uczestników regat na mapie w sposób czytelny dla organizatora i publiczności.",
  },
  {
    title: "Przebieg wyścigu",
    text: "Widok tras i historii ruchu pomaga analizować przebieg wydarzenia po jego zakończeniu.",
  },
  {
    title: "Komunikacja online",
    text: "Link do wydarzenia może być wykorzystany w materiałach organizatora, komunikatach i relacjach.",
  },
];

export default function Regatta() {
  return (
    <section id="regatta" className="bg-lightBg py-20">
      <div id="sport-monitoring" className="container mx-auto px-4">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Omni Regatta
          </p>
          <h2 className="text-3xl font-bold text-primary">
            Regaty i monitoring wydarzeń sportowych.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            W Omni Regatta organizatorzy i widzowie śledzą pozycje jachtów na mapie.
            Na biegi, rajdy i inne zawody terenowe oferujemy monitoring GPS zawodników z odtwarzaniem tras.
          </p>
          <a
            className="btn-primary mt-8 inline-flex"
            href="https://regatta.osgps.pl/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Przejdź do strony Omni Regatta
          </a>
          <a className="mt-4 block font-semibold text-primary underline" href="https://sport.osgps.pl/" target="_blank" rel="noopener noreferrer">Monitoring pozostałych wydarzeń sportowych</a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {regattaFeatures.map((feature) => (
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
