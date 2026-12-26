import forguardPreview from '../assets/platforms/forguard-web.webp';
import wialonPreview from '../assets/platforms/wialon-dashboard.jpg';

export default function PlatformsTeaser() {
  return (
    <section id="platformy" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Forguard i Wialon
            </p>
            <h2 className="text-3xl font-bold text-primary">
              Platformy GPS dopasowane do skali floty i sposobu pracy.
            </h2>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              Forguard sprawdza się przy prostym monitoringu pojazdów, aplikacji
              mobilnej i szybkiej obsłudze klienta. Wialon daje szersze możliwości:
              raporty, geozony, czujniki, CAN, paliwo, styl jazdy i integracje.
            </p>
            <a className="btn-primary mt-8 inline-flex" href="/forguard-wialon/">
              Przejdź do opisu funkcji
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-lg border border-gray-200 bg-lightBg shadow-card">
              <img
                src={forguardPreview}
                alt="Forguard - aplikacja web do monitoringu GPS"
                width="800"
                height="745"
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-contain p-4"
              />
              <figcaption className="border-t border-gray-200 bg-white p-4 font-semibold text-primary">
                Forguard: web i mobile
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-lg border border-gray-200 bg-lightBg shadow-card">
              <img
                src={wialonPreview}
                alt="Wialon - dashboard monitoringu floty"
                width="1100"
                height="653"
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-contain p-4"
              />
              <figcaption className="border-t border-gray-200 bg-white p-4 font-semibold text-primary">
                Wialon: raporty i flota
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
