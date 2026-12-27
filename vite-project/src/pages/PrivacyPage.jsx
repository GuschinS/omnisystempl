export default function PrivacyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="container py-16">
      <article className="mx-auto max-w-3xl space-y-5 text-gray-700">
        <h1 className="text-3xl font-bold text-primary">Polityka prywatności</h1>
        <h2 className="pt-4 text-xl text-primary">Kto odpowiada za Twoje dane?</h2>
        <p>Administratorem danych w serwisie osgps.pl jest Sergei Gushchin, prowadzący
          działalność pod nazwą OMNI System Sergei Gushchin, ul. Kazimierza Porębskiego 13/29,
          80-180 Gdańsk, NIP 5833439805. W sprawach związanych z ochroną danych napisz
          na <a className="underline" href="mailto:info@osgps.pl">info@osgps.pl</a>.</p>
        <h2 className="pt-4 text-xl text-primary">Co dzieje się po wysłaniu wiadomości?</h2>
        <p>Formularz przekazuje nam Twoje imię, adres e-mail i treść wiadomości.
          Podanie danych jest dobrowolne, ale bez wypełnienia tych pól nie wyślesz formularza.
          Możesz też skontaktować się z nami bezpośrednio przez e-mail lub telefon.</p>
        <p>Jeśli prosisz o przygotowanie oferty przed zawarciem z nami umowy we własnym imieniu,
          przetwarzamy dane, by podjąć działania na Twoje żądanie (art. 6 ust. 1 lit. b RODO).
          Na pozostałe pytania odpowiadamy w ramach naszego prawnie uzasadnionego interesu,
          którym jest prowadzenie korespondencji z osobami zainteresowanymi usługami
          (art. 6 ust. 1 lit. f RODO).</p>
        <h2 className="pt-4 text-xl text-primary">Kto może otrzymać dane?</h2>
        <p>Korzystamy z usług dostawców hostingu i poczty elektronicznej. Formularz obsługuje
          Formspree, Inc. Usługa może przetwarzać dane, w tym adres IP, poza Europejskim
          Obszarem Gospodarczym, m.in. w USA.
          Zobacz <a className="underline" href="https://formspree.io/legal/privacy-policy/"
            target="_blank" rel="noopener noreferrer">politykę prywatności Formspree</a>.
          Informacje o zabezpieczeniach transferu i ich kopię możesz uzyskać, pisząc do nas.</p>
        <h2 className="pt-4 text-xl text-primary">Jak długo przechowujemy dane?</h2>
        <p>Korespondencję przechowujemy do zakończenia sprawy. Jeśli jest potrzebna do ustalenia,
          dochodzenia lub obrony roszczeń, możemy zachować ją do upływu terminu ich przedawnienia
          lub zakończenia postępowania (art. 6 ust. 1 lit. f RODO).</p>
        <p>Serwer może zapisywać adres IP, czas i adres żądanej strony w logach na okres
          niezbędny do wykrywania i wyjaśniania awarii oraz nadużyć. Podstawą jest nasz prawnie
          uzasadniony interes w zapewnieniu bezpieczeństwa serwisu (art. 6 ust. 1 lit. f RODO).
          Na osgps.pl nie stosujemy reklamowych ani analitycznych plików cookies.</p>
        <h2 className="pt-4 text-xl text-primary">Jakie masz prawa?</h2>
        <p>Możesz poprosić o dostęp do danych, ich sprostowanie, usunięcie lub ograniczenie
          przetwarzania oraz, gdy spełnione są warunki RODO, o przeniesienie danych.
          Nie podejmujemy wobec Ciebie decyzji w sposób zautomatyzowany ani nie profilujemy Cię.</p>
        <p><strong>Masz prawo wnieść sprzeciw z przyczyn związanych z Twoją szczególną sytuacją,
          gdy podstawą przetwarzania jest nasz prawnie uzasadniony interes.</strong></p>
        <p>Możesz również złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p>
        <a className="inline-block text-primary underline" href="/#contact">Wróć do kontaktu</a>
      </article>
    </main>
  )
}
