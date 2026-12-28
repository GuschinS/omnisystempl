// src/components/Hero.jsx
export default function Hero() {
  return (
    <section id="home" className="bg-primary text-white">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            OMNI System / osgps.pl
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Monitoring GPS i kontrola paliwa dla firm.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-blue-50 md:text-xl">
            Wdrażamy systemy GPS dla flot i maszyn oraz pomagamy rozliczać paliwo w firmie.
            Z Gdańska obsługujemy klientów w całej Polsce. Zapewniamy też śledzenie
            regat i innych zawodów na żywo.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="btn-primary text-center" href="#directions">
              Zobacz kierunki
            </a>
            <a
              className="rounded border border-white px-4 py-2 text-center font-semibold text-white transition-colors hover:bg-white hover:text-primary"
              href="#contact"
            >
              Skontaktuj się
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
