import Consumption from '../components/Consumption'
import { useEffect, useState } from 'react'

const shop = import.meta.env.DEV ? 'http://127.0.0.1:4321' : 'https://sklep.osgps.pl'
const scenarios = [
  {
    id: 'operacje', tab: 'Kontrola operacyjna', title: 'Czy ilość paliwa w zbiorniku zgadza się z paragonem?',
    text: 'Zestawiamy godzinę i miejsce transakcji z pozycją GPS pojazdu. Odczyty sondy przed tankowaniem i po nim pozwalają porównać przyrost paliwa z liczbą litrów na paragonie lub w raporcie karty paliwowej.',
    note: 'Przy nagłym spadku poziomu sprawdź czas postoju, nachylenie pojazdu i odczyt po ustabilizowaniu paliwa. Różnica sama w sobie nie dowodzi kradzieży.',
    caption: 'Rozliczenie tankowania',
    labels: ['Ilość paliwa na paragonie', 'Stan paliwa przed tankowaniem', 'Stan paliwa po tankowaniu'], demo: ['80', '120', '192']
  },
  {
    id: 'zuzycie', tab: 'Zużycie paliwa', demo: []
  },
  {
    id: 'cysterny', tab: 'Autocysterny', title: 'Ile paliwa z autocysterny odebrały maszyny?',
    text: 'Od załadunku w bazie po ostatnie wydanie na budowie śledzimy poziom paliwa w komorach cysterny. Każde wydanie z przepływomierza można zestawić z przyrostem paliwa u odbiorcy.',
    note: 'Porównaj te same tankowania po obu stronach. Paliwo zużyte przez silnik autocysterny rozlicz oddzielnie od przewożonego ładunku.',
    caption: 'Rozliczenie wydań',
    labels: ['Wydano z autocysterny', 'Odebrano w maszynach'], demo: ['2500', '2470']
  },
  {
    id: 'bilans', tab: 'Magazyny paliw', title: 'Czy stan zbiornika zgadza się z ewidencją?',
    text: 'Kontrolujemy zapas w zbiornikach stacjonarnych, dostawy i wydania z dystrybutora. Próg minimalnego poziomu pomaga zaplanować kolejną dostawę przed wyczerpaniem zapasu.',
    note: 'Do stanu początkowego dodaj dostawy i odejmij wydania. Wynik porównaj z odczytem po ostatnim wydaniu. Przy rozbieżności sprawdź temperaturę paliwa i kalibrację zbiornika.',
    caption: 'Kalkulator bilansu paliwa',
    labels: ['Stan początkowy', 'Dostawy', 'Wydania', 'Stan zmierzony na koniec'],
    demo: ['5000', '30000', '27500', '7120']
  }
]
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
          <h2 className={title}>Od dostawy paliwa po rzeczywiste zużycie</h2>
        </div>
        <div>
          <p className="text-lg text-gray-600">Monitorujemy poziom paliwa w pojazdach, maszynach i zbiornikach stacjonarnych. Rejestrujemy tankowania i ubytki, analizujemy zużycie oraz pomagamy prowadzić bilans paliwowy przedsiębiorstwa.</p>
          <a className="btn-primary mt-6 inline-flex" href="/kontrola-paliwa/">Kontrola paliwa i kalkulator bilansu</a>
        </div>
      </div>
    </section>
  )
}

function FuelControls() {
  const fromHash = () => scenarios.findIndex(item => '#' + item.id === window.location.hash)
  const [active, setActive] = useState(() => Math.max(0, fromHash()))
  const [inputs, setInputs] = useState(() => scenarios.map(item => item.demo))
  const [price, setPrice] = useState('7.00')
  const [usage, setUsage] = useState({})
  const { id, tab, title: heading, text, note, caption, labels, demo } = scenarios[active]
  const values = inputs[active]
  const setValues = next => setInputs(inputs.map((group, i) => i === active ? next : group))

  useEffect(() => {
    const onHash = () => {
      const index = fromHash()
      if (index >= 0) setActive(index)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function select(index) {
    setActive(index)
    window.history.replaceState(window.history.state, '', '#' + scenarios[index].id)
  }

  function navigate(event, index) {
    const count = scenarios.length
    const next = { ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(next)
    document.getElementById('tab-' + scenarios[next].id).focus()
  }

  const consumption = id === 'zuzycie'
  const storage = id === 'bilans'
  const numberValid = v => /^\d{1,9}(\.\d{1,2})?$/.test(v)
  const valid = values.every(numberValid)
  const priceValid = /^\d{1,3}(\.\d{1,2})?$/.test(price) && Number(price) > 0
  // Reconcile in hundredths of a litre before rounding the value to grosze.
  const refuelling = id === 'operacje'
  const [first, second, third, fourth] = values.map(v => Math.round(Number(v) * 100))
  const expected = storage ? first + second - third : first
  const actual = storage ? fourth : refuelling ? third - second : second
  const difference = actual - expected
  const cost = Math.round(Math.abs(difference) * Math.round(Number(price) * 100) / 100) / 100
  const amount = n => litres.format(n / 100) + ' l'
  const priceError = 'Podaj cenę od 0,01 do 999,99 zł/l z dokładnością do grosza.'
  const reference = storage ? 'w ewidencji' : id === 'operacje' ? 'na paragonie' : 'wydano z autocysterny'

  return (
    <section className="relative bg-lightBg pb-16">
      {scenarios.map(item => <span key={item.id} id={item.id} className="absolute top-0" />)}
      <div className="mb-10 border-b border-gray-200 bg-white">
        <div className="container grid grid-cols-2 md:grid-cols-4" role="tablist" aria-label="Kontrola paliwa">
          {scenarios.map((item, i) => (
            <button type="button" key={item.id} role="tab" id={'tab-' + item.id}
              aria-selected={active === i} aria-controls="fuel-panel" tabIndex={active === i ? 0 : -1}
              onClick={() => select(i)} onKeyDown={event => navigate(event, i)}
              className={'border-b-4 px-2 py-5 text-sm font-semibold text-primary hover:bg-blue-50 lg:text-lg ' +
                (active === i ? 'border-accent bg-blue-50' : 'border-transparent')}>
              {item.tab}
            </button>
          ))}
        </div>
      </div>
      <div className="container grid items-start gap-8 lg:grid-cols-2 lg:gap-12" role="tabpanel" id="fuel-panel" aria-labelledby={'tab-' + id}>
        {consumption ? <Consumption price={price} setPrice={setPrice} usage={usage} setUsage={setUsage} /> : <>
        <div>
          <p className={eyebrow}>{tab}</p>
          <h2 className={title}>{heading}</h2>
          <p className="mt-5 text-lg">{text}</p>
          <p className="mt-5 border-l-4 border-accent pl-4">{note}</p>
        </div>
        <div className="min-w-0 rounded-lg border border-gray-200 bg-white p-5 shadow-card sm:p-8">
          <h3 className="mb-5 text-xl text-primary">{caption}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {labels.map((label, i) => (
              <label key={label} className={'flex min-w-0 flex-col text-sm font-semibold text-primary' + (refuelling && i === 0 ? ' sm:col-span-2' : '')}>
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
            {!valid ? 'Podaj nieujemne wartości, maksymalnie 9 cyfr i 2 miejsca po przecinku.' :
              expected < 0 ? 'Wydania przekraczają dostępny zapas. Sprawdź dane.' :
              refuelling && actual < 0 ? 'Stan po tankowaniu jest niższy niż przed tankowaniem. Sprawdź odczyty.' :
              <>{storage && <>Stan oczekiwany: {amount(expected)}</>}
                {refuelling && <>Przyrost paliwa w zbiorniku: {amount(actual)}</>}
                <strong className="mt-1 block text-2xl">{difference === 0 ? 'Bilans zgodny' : amount(Math.abs(difference)) + (difference < 0 ? ' mniej niż ' : ' więcej niż ') + reference}</strong>
                <span className="mt-1 block font-semibold">{priceValid ? 'Wartość różnicy: ' + money.format(cost) : priceError}</span>
              </>}
          </output>
          <button type="button" className="text-sm font-semibold text-primary underline" onClick={() => { setValues(demo); setPrice('7.00') }}>Przywróć dane przykładowe</button>
        </div>
        </>}
      </div>
    </section>
  )
}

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
      <FuelControls />
      <aside className="container pt-12"><p className="max-w-4xl"><strong>Bilans całej firmy:</strong> tankowanie z własnej bazy to przesunięcie paliwa między zbiornikami, a nie kolejny zakup. W bilansie uwzględnij zapasy w bazie i w pojazdach, zakupy zewnętrzne oraz wydania poza firmę.</p></aside>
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
          <p className="mt-5 max-w-3xl">Korzystamy z ponad 15 lat doświadczenia w pracy z czujnikami poziomu paliwa Omnicomm. Na początek proponujemy wybrać jeden pojazd lub zbiornik. Dobierzemy czujnik, sprawdzimy jego zgodność z lokalizatorem GPS i pomożemy zaplanować integrację z systemem monitoringu.</p>
          <p className="mt-4 max-w-3xl">Przed rozmową przygotuj informacje o liczbie i pojemności zbiorników oraz modelach lokalizatorów GPS. Jeśli potrzebujesz również montażu, podaj lokalizację. Na podstawie tych informacji i zakresu prac ustalimy, czy możemy go zorganizować.</p>
          <a href="/#contact" className="btn-primary mt-6 inline-flex">Omów wdrożenie</a>
        </div>
      </section>
    </main>
  )
}
