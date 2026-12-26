// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-primary py-8 text-white">
      <div className="container mx-auto grid gap-4 px-4 text-center text-sm md:grid-cols-3 md:text-left">
        <p>&copy; 2021–{new Date().getFullYear()} OMNI System / osgps.pl</p>
        <address className="not-italic text-center text-blue-50">
          Gdańsk, Polska
          <br />
          <a className="underline" href="/polityka-prywatnosci/">Polityka prywatności</a>
        </address>
        <p className="md:text-right">
          <a className="text-blue-50 hover:text-white" href="tel:+48797807995">
            +48 797 807 995
          </a>
          {" · "}
          <a className="text-blue-50 hover:text-white" href="mailto:info@osgps.pl">
            info@osgps.pl
          </a>
        </p>
      </div>
    </footer>
  );
}
