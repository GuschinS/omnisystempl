// src/components/Shop.jsx
export default function Shop() {
  return (
    <section id="shop" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 rounded-lg border border-gray-200 p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Sklep GPS
            </p>
            <h2 className="text-3xl font-bold text-primary">
              Katalog urządzeń GPS i akcesoriów.
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Sklep GPS działa jako osobna część OMNI System. Na sklep.osgps.pl
              można porównać modele lokalizatorów, dobrać akcesoria i złożyć
              zamówienie online.
            </p>
          </div>
          <a
            className="btn-primary text-center"
            href="https://sklep.osgps.pl"
            rel="noopener noreferrer"
            target="_blank"
          >
            Otwórz sklep
          </a>
        </div>
      </div>
    </section>
  );
}
