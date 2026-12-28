// src/components/Directions.jsx
const directions = [
  {
    title: "Monitoring transportu",
    lead: "System GPS dla firmowych flot, pojazdów, maszyn i zespołów pracujących w terenie.",
    items: ["lokalizacja pojazdów", "raporty i geostrefy", "kontrola paliwa i pracy kierowców"],
    cta: "Zobacz możliwości",
    href: "#features",
  },
  {
    title: "Kontrola paliwa",
    lead: "Pomiar poziomu paliwa w pojazdach, maszynach i zbiornikach na terenie bazy.",
    items: ["zużycie paliwa", "tankowania i ubytki", "bilans paliwowy firmy"],
    cta: "Poznaj rozwiązanie",
    href: "#paliwo",
  },
  {
    title: "Omni Regatta",
    lead: "Śledzenie regat i innych wydarzeń sportowych na żywo oraz analiza tras po zawodach.",
    items: ["pozycje uczestników", "mapy dla widzów", "narzędzia dla organizatorów"],
    cta: "Omni Regatta",
    href: "#regatta",
  },
  {
    title: "Sklep GPS",
    lead: "Osobny katalog lokalizatorów GPS i akcesoriów dla pojazdów, maszyn oraz zastosowań indywidualnych.",
    items: ["lokalizatory", "akcesoria", "dobór urządzenia"],
    cta: "Przejdź do sklepu",
    href: "#shop",
  },
];

export default function Directions() {
  return (
    <section id="directions" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-bold text-primary">
            Kierunki OMNI System
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Wybierz usługę dla swojej floty, bazy paliwowej lub zawodów sportowych
            albo przejdź do katalogu urządzeń GPS.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {directions.map((direction) => (
            <article
              className="flex flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-card transition-shadow hover:shadow-hover"
              key={direction.title}
            >
              <h3 className="text-xl font-semibold text-primary">{direction.title}</h3>
              <p className="mt-3 text-gray-600">{direction.lead}</p>
              <ul className="mt-5 space-y-2 text-gray-700">
                {direction.items.map((item) => (
                  <li className="flex gap-2" key={item}>
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                className="mt-auto pt-6 inline-flex font-semibold text-accent hover:text-primary"
                href={direction.href}
              >
                {direction.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
