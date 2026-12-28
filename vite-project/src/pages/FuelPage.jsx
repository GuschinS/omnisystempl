import { useState } from 'react'

const shop = import.meta.env.DEV ? 'http://127.0.0.1:4321' : 'https://sklep.osgps.pl'
const demo = ['5000', '30000', '27500', '7120']
const labels = ['Stan początkowy', 'Dostawy', 'Wydania', 'Stan zmierzony na koniec']
const litres = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 2 })
const money = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' })
const title = 'text-3xl font-bold text-primary'
const eyebrow = 'mb-3 text-sm font-semibold uppercase text-accent'

export function FuelIntro() {
  return (
    <section id="paliwo" className="bg-white py-20">
      <div className="container grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className={eyebrow}>Kontrola paliwa</p>
          <h2 className={title}>Ile paliwa trafia z bazy do maszyn?</h2>
        </div>
        <div>
          <p className="text-lg text-gray-600">Porównujemy wskazania dystrybutora ze zmianami poziomu paliwa w zbiornikach pojazdów. Dzięki temu widać, które tankowania wymagają sprawdzenia i jak zgadza się bilans całej bazy.</p>
          <a className="btn-primary mt-6 inline-flex" href="/kontrola-paliwa/">Kontrola paliwa i kalkulator bilansu</a>
        </div>
      </div>
    </section>
  )
}

function Balance() {
  const [values, setValues] = useState(demo)
  const [price, setPrice] = useState('7.00')
  const priceValid = /^\d{1,3}(\.\d{1,2})?$/.test(price) && Number(price) > 0
  // Calculate in hundredths of a litre to avoid rounding discrepancies.
  const [start, received, issued, measured] = values.map(v => Math.round(Number(v) * 100))
  const expected = start + received - issued
  const difference = measured - expected
  const priceInGrosz = Math.round(Number(price) * 100)
  const cost = Math.round(Math.abs(difference) * priceInGrosz / 100) / 100
  const valid = values.every(v => /^\d{1,9}(\.\d{1,2})?$/.test(v))
  const amount = n => litres.format(n / 100) + ' l'
  return (
    <section id="bilans" className="bg-lightBg py-16">
      <div className="container grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className={eyebrow}>Rozliczenie zbiornika w bazie</p>
          <h2 className={title}>Kalkulator bilansu paliwa</h2>
          <p className="mt-5 text-lg">Stan początkowy + dostawy − wydania = oczekiwany stan końcowy.</p>
          <p className="mt-4">Wprowadź odczyty z jednego okresu, w litrach. Porównaj stan oczekiwany z pomiarem wykonanym po ostatnim wydaniu. Obliczenia odbywają się w przeglądarce.</p>
          <p className="mt-4">Przy rozbieżności najpierw sprawdź godziny odczytów, dokumenty dostaw, temperaturę paliwa i kalibrację. Sama różnica nie przesądza o przyczynie.</p>
        </div>
        <div className="min-w-0 rounded-lg border border-gray-200 bg-white p-5 shadow-card sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {labels.map((label, i) => (
              <label key={label} className="flex min-w-0 flex-col text-sm font-semibold text-primary">
                <span className="mb-2">{label} (l)</span>
                <input className="mt-auto block w-full min-w-0 rounded border border-gray-300 p-3 text-lg tabular-nums focus:border-accent" type="number" step="0.01" min="0" max="999999999.99" inputMode="decimal"
                  value={values[i]} onChange={event => setValues(values.map((v, j) => i === j ? event.target.value : v))} />
              </label>
            ))}
          </div>
          <label className="mt-4 block text-sm font-semibold text-primary">
            Cena paliwa (zł/l)
            <input className="mt-2 block w-full rounded border border-gray-300 p-3 text-lg tabular-nums focus:border-accent"
              type="number" step="0.01" min="0.01" max="999.99" inputMode="decimal"
              value={price} onChange={event => setPrice(event.target.value)} />
          </label>
          <output className="my-5 block border-l-4 border-accent pl-4 text-primary">
            {!valid ? 'Podaj cztery nieujemne wartości, maksymalnie 9 cyfr i 2 miejsca po przecinku.' :
              expected < 0 ? 'Wydania przekraczają dostępny zapas. Sprawdź dane.' :
              <>Stan oczekiwany: {amount(expected)}
                <strong className="mt-1 block text-2xl">{difference === 0 ? 'Bilans zgodny' : amount(Math.abs(difference)) + (difference < 0 ? ' mniej niż w ewidencji' : ' więcej niż w ewidencji')}</strong>
                <span className="mt-1 block font-semibold">{priceValid ? 'Wartość różnicy: ' + money.format(cost) : 'Podaj cenę od 0,01 do 999,99 zł/l z dokładnością do grosza.'}</span>
              </>}
          </output>
          <button type="button" className="text-sm font-semibold text-primary underline" onClick={() => { setValues(demo); setPrice('7.00') }}>Przywróć dane przykładowe</button>
        </div>
      </div>
    </section>
  )
}

const steps = [
  ['01', 'Dostawa do bazy', 'Porównaj ilość z dokumentu dostawy ze zmianą poziomu w zbiorniku. Uwzględnij wydania w trakcie rozładunku.'],
  ['02', 'Tankowanie maszyny', 'Zestaw wydanie z dystrybutora z przyrostem paliwa w maszynie. Sprawdź godzinę, miejsce i numer pojazdu.'],
  ['03', 'Praca w terenie', 'Od stanu początkowego i tankowań odejmij stan końcowy. Przed obliczeniem spalania wyjaśnij inne ubytki i przelewy.'],
]

export default function FuelPage() {
  return (
    <main id="main-content" tabIndex={-1} className="text-gray-700">
      <section className="bg-primary py-20 text-white">
        <div className="container">
          <p className={eyebrow}>OMNI System / Kontrola paliwa</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl">Kontrola zużycia paliwa i bilans paliwowy przedsiębiorstwa</h1>
          <p className="mt-6 max-w-3xl text-xl text-blue-50">Ile litrów dostarczono do bazy, ile wydano i ile faktycznie trafiło do pojazdów? Łączymy odczyty z sond, GPS i ewidencji tankowań, żeby można było sprawdzić każdą z tych liczb.</p>
          <div className="mt-8 flex flex-col gap-3 text-center sm:flex-row">
            <a href="#bilans" className="btn-primary">Kalkulator bilansu paliwa</a>
            <a href="/#contact" className="rounded border border-white px-4 py-2 font-semibold hover:bg-white hover:text-primary">Umów konsultację</a>
          </div>
        </div>
      </section>
      <section className="container py-16">
        <p className={eyebrow}>Od dostawy do zużycia</p>
        <h2 className={title}>Trzy punkty kontroli</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map(([n, name, text]) => <li className="border-t-2 border-accent pt-4" key={n}>
            <h3 className="mb-3 text-xl text-primary"><span className="mr-3 text-accent">{n}</span>{name}</h3>{text}
          </li>)}
        </ol>
        <p className="mt-8 max-w-4xl"><strong>Bilans całej firmy:</strong> paliwo wydane z własnej bazy do własnego pojazdu zmienia miejsce, ale pozostaje w firmie. W rozliczeniu łącznym nie doliczaj go drugi raz do zakupów. Uwzględnij zapasy w bazie i w pojazdach, zakupy zewnętrzne oraz wydania poza firmę.</p>
      </section>
      <Balance />
      <section className="container py-16">
        <p className={eyebrow}>Dobór pomiaru</p>
        <h2 className={title}>Kiedy wystarczy CAN, a kiedy potrzebna jest sonda?</h2>
        <div className="my-8 grid gap-8 md:grid-cols-2">
          <div><h3 className="mb-3 text-xl text-primary">Dane z komputera pojazdu</h3>
            <p>W transporcie drogowym do porównania spalania na 100 km często wystarczy odczyt zużycia z magistrali CAN. Zakres i rozdzielczość danych zależą od modelu pojazdu. W maszynach budowlanych i rolniczych warto też zestawić litry z motogodzinami.</p></div>
          <div><h3 className="mb-3 text-xl text-primary">Niezależna sonda poziomu paliwa</h3>
            <p>Sonda mierzy poziom, nie przepływ paliwa do silnika. Tabela litrażowania pozwala przeliczyć odczyt na litry dla konkretnego kształtu zbiornika. W agregatach i zbiornikach stacjonarnych pomiar działa niezależnie od elektroniki pojazdu.</p></div>
        </div>
        <a className="btn-primary inline-flex text-center" target="_blank" rel="noopener noreferrer" href={shop + '/kontrola-paliwa/'}>Zobacz sondy paliwowe Omnicomm</a>
      </section>
      <section className="bg-lightBg py-16">
        <div className="container">
          <h2 className={title}>Jak wygląda wdrożenie?</h2>
          <p className="mt-5 max-w-3xl">Zaczynamy od jednego pojazdu lub zbiornika. Sprawdzamy istniejące urządzenia, sposób ewidencji i dostępne dane. Po montażu i kalibracji porównujemy wskazania z kontrolnym tankowaniem. Dopiero po weryfikacji raportu rozszerzamy system na kolejne obiekty.</p>
          <p className="mt-4 max-w-3xl">Do rozmowy przygotuj liczbę zbiorników, ich pojemność i modele lokalizatorów. Obsługujemy firmy z Gdańska i całej Polski.</p>
          <a href="/#contact" className="btn-primary mt-6 inline-flex">Omów wdrożenie</a>
        </div>
      </section>
    </main>
  )
}
