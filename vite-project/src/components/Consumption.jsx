const defaults = {
  mode: 'km', distance: '800', hours: '16', idle: '30', idleRate: '3',
  reference: '28', moving: '32', fleet: '20', monthly: '10000',
  workHours: '15', idleHours: '5', workNorm: '13', workRate: '15', machineIdleRate: '3',
  machines: '20', monthlyHours: '160',
}
const decimal = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 2 })
const currency = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' })
const fmt = value => decimal.format(value)
const money = value => currency.format(value)
const valid = (value, min = 0) => /^\d{1,9}(\.\d{1,2})?$/.test(value) && Number(value) >= min

function Field({ label, value, change, min = 0, whole = false }) {
  return (
    <label className="flex min-w-0 flex-col text-sm font-semibold text-primary">
      <span className="mb-2">{label}</span>
      <input className="mt-auto min-w-0 rounded border border-gray-300 p-3 text-lg tabular-nums focus:border-accent"
        type="number" step={whole ? 1 : 0.01} min={min} inputMode={whole ? 'numeric' : 'decimal'}
        value={value} onChange={event => change(event.target.value)} />
    </label>
  )
}

function FleetCosts({ fleet, monthly, perUnit, machine = false }) {
  if (!valid(fleet, 1) || !Number.isInteger(Number(fleet)) || !valid(monthly, 0.01))
    return <p>{machine ? 'Podaj całkowitą liczbę maszyn i dodatnią liczbę motogodzin.' : 'Podaj całkowitą liczbę pojazdów i dodatni przebieg miesięczny.'}</p>
  const cost = Math.abs(perUnit * monthly)
  return [[machine ? 'Maszyna / miesiąc' : 'Pojazd / miesiąc', cost], ['Flota / miesiąc', cost * fleet], ['Flota / rok', cost * fleet * 12]].map(([label, amount]) =>
    <p key={label} className="mt-2 flex flex-wrap justify-between gap-1 last:text-lg last:font-bold">
      <span>{label}</span><strong>{money(amount)}</strong>
    </p>)
}

function MachineReport({ data, price }) {
  const { workHours, idleHours, workNorm, workRate, machineIdleRate } = data
  if (!valid(workHours) || !valid(idleHours) || Number(workHours) + Number(idleHours) === 0)
    return 'Podaj czas pracy osprzętu i biegu jałowego. Ich suma musi być większa od zera.'
  if (!valid(workNorm, 0.01) || !valid(workRate) || !valid(machineIdleRate))
    return 'Podaj dodatnią normę i nieujemne zużycie paliwa.'

  const hours = Number(workHours) + Number(idleHours)
  const work = workHours * workRate
  const idle = idleHours * machineIdleRate
  const total = work + idle
  const difference = (workRate - workNorm) * workHours
  const delta = Math.round((difference + idle) * 1e8) / 1e8
  return (
    <>
      <span className="text-sm font-semibold">Średni koszt paliwa na motogodzinę silnika</span>
      <strong className="block text-3xl">{money(total * price / hours)}/mth</strong>
      <p>Średnie zużycie: {fmt(total / hours)} l/mth</p>
      <p>Łącznie: {fmt(hours)} mth · {fmt(total)} l · {money(total * price)}</p>
      {[
        ['Praca osprzętu', workHours, work],
        ['Bieg jałowy', idleHours, idle],
      ].map(([label, time, fuel]) => (
        <div key={label} className="mt-5">
          <div className="flex flex-wrap justify-between gap-1">
            <strong>{label}</strong>
            <span>{fmt(time)} mth ({fmt(time * 100 / hours)}%)</span>
          </div>
          <meter className="fuel-meter" aria-label={label} min="0" max={hours} value={time} />
          <p>{fmt(fuel)} l · {money(fuel * price)}</p>
        </div>
      ))}
      <div className="mt-5 border-t border-gray-200 pt-4">
        <h4 className="text-xl">Praca osprzętu a norma</h4>
        {Number(workHours) === 0 ? <p>Brak pracy osprzętu w tym okresie.</p> : <>
          <p>Norma: {fmt(workNorm)} l/mth · Faktycznie: {fmt(workRate)} l/mth</p>
          <p>{difference === 0 ? 'Zużycie zgodne z normą.' :
            <>W ciągu {fmt(workHours)} mth: {fmt(Math.abs(difference))} l {difference > 0 ? 'powyżej' : 'poniżej'} normy ({money(Math.abs(difference) * price)}).</>}</p>
          <p className="mt-3">Bieg jałowy: +{fmt(idle / workHours)} l/mth pracy osprzętu</p>
          <p>Koszt paliwa na motogodzinę pracy osprzętu z uwzględnieniem biegu jałowego:</p>
          <strong className="text-xl">{money(total * price / workHours)}/mth</strong>
        </>}
      </div>
      <div className="mt-5 border-t border-gray-200 pt-4">
        <h4 className="text-xl">{delta < 0 ? 'Oszczędność względem normy' : delta > 0 ? 'Koszt ponad normę' : 'Koszt zgodny z normą'}</h4>
        <p className="mb-3 text-sm">Porównanie z normą dla tego samego czasu pracy osprzętu bez biegu jałowego.</p>
        <p className="flex flex-wrap justify-between gap-1"><span>{fmt(hours)} mth · {fmt(Math.abs(delta))} l różnicy</span><strong>{money(Math.abs(delta) * price)}</strong></p>
        <FleetCosts machine fleet={data.machines} monthly={data.monthlyHours} perUnit={delta * price / hours} />
      </div>
    </>
  )
}

function VehicleReport({ data, price }) {
  const { distance, hours, idle, idleRate, moving, reference, fleet, monthly } = data
  if (!valid(distance, 0.01) || !valid(hours, 0.01) || !valid(reference, 0.01))
    return 'Podaj przebieg, czas pracy i zużycie referencyjne większe od zera.'
  if (!valid(moving) || !valid(idleRate)) return 'Podaj nieujemne zużycie paliwa z dokładnością do dwóch miejsc po przecinku.'

  // Both rates exclude stationary operation. Scale the unrounded trip difference.
  const idleHours = hours * idle / 100
  const minutes = Math.round(idleHours * 60)
  const parked = idleHours * idleRate
  const baseline = reference * distance / 100
  const driving = moving * distance / 100
  const total = driving + parked
  const delta = Math.round((total - baseline) * 1e8) / 1e8
  const rows = [
    ['Zużycie referencyjne', baseline],
    ['Jazda', driving],
    ['Postój z włączonym silnikiem', parked],
  ]
  return (
    <>
      <span className="text-sm font-semibold">Koszt paliwa na kilometr</span>
      <strong className="block text-3xl">{money(total * price / distance)}/km</strong>
      <div className="flex flex-col sm:flex-row sm:gap-4">
        <span>Średnio {fmt(total * 100 / distance)} l/100 km</span>
        <span>{money(total * price)} za trasę</span>
      </div>
      <div className="my-5 space-y-3">
        {rows.map(([name, value]) => (
          <div key={name}>
            <div className="flex justify-between gap-1 text-sm">
              <span>{name}</span><strong className="min-w-[7ch] whitespace-nowrap text-right">{fmt(value)} l</strong>
            </div>
            <meter className="fuel-meter" aria-label={name} min="0" max={Math.max(baseline, driving, parked)} value={value} />
          </div>
        ))}
      </div>
      {driving === baseline ? <p>Spalanie w ruchu zgodne z normą.</p> :
        <div>
          <p>W ruchu: {fmt(Math.abs(moving - reference))} l/100 km {driving < baseline ? 'poniżej' : 'powyżej'} normy ({fmt(Math.abs(moving - reference) / reference * 100)}%).</p>
          <p>Na trasie {fmt(distance)} km: {fmt(Math.abs(driving - baseline))} l {driving < baseline ? 'mniej' : 'więcej'} ({money(Math.abs(driving - baseline) * price)}).</p>
        </div>}
      <div className="mt-2 grid gap-1 sm:grid-cols-[1fr_auto] sm:text-right">
        <span className="text-left">Postój: {Math.floor(minutes / 60)} godz. {minutes % 60} min</span>
        <strong>{money(parked * price)}</strong>
        <span className="text-left">Wpływ na spalanie:</span>
        <strong className="whitespace-nowrap">+{fmt(parked * 100 / distance)} l/100 km</strong>
      </div>
      <div className="mt-5 border-t border-gray-200 pt-4">
        <h4 className="text-xl">{delta < 0 ? 'Oszczędność względem normy' : delta > 0 ? 'Koszt ponad normę' : 'Koszt zgodny z normą'}</h4>
        <p className="mb-3 text-sm">Punkt odniesienia: {fmt(reference)} l/100 km bez postoju · {money(reference * price / 100)}/km</p>
        <p className="flex flex-col justify-between gap-1 sm:flex-row"><span>Trasa · {fmt(Math.abs(delta))} l różnicy</span><strong>{money(Math.abs(delta) * price)}</strong></p>
        <FleetCosts fleet={fleet} monthly={monthly} perUnit={delta * price / distance} />
      </div>
    </>
  )
}

export default function Consumption({ price, setPrice, usage, setUsage }) {
  const data = { ...defaults, ...usage }
  const vehicle = data.mode === 'km'
  const totalTicks = valid(data.workHours) && valid(data.idleHours)
    ? Math.round((Number(data.workHours) + Number(data.idleHours)) * 100) : 0
  const share = totalTicks ? data.idleHours * 10000 / totalTicks : 0
  function splitHours(event) {
    const idleTicks = Math.round(totalTicks * event.target.value / 100)
    setUsage({ ...usage, workHours: String((totalTicks - idleTicks) / 100), idleHours: String(idleTicks / 100) })
  }
  const set = (key, value) => setUsage({ ...usage, [key]: value })
  const field = (key, label, min, whole) => (
    <Field label={label} value={data[key]} change={value => set(key, value)} min={min} whole={whole} />
  )
  return (
    <>
      <div className="min-w-0">
        <h2 className="mb-5 text-3xl text-primary">Zużycie i koszt paliwa</h2>
        <div role="group" aria-label="Sposób rozliczenia" className="mb-5 grid grid-cols-2 gap-1 rounded-lg bg-blue-50 p-1">
          {['km', 'hours'].map(key => (
            <button key={key} type="button" aria-pressed={data.mode === key} onClick={() => set('mode', key)}
              className={'rounded-md py-3 font-semibold ' + (data.mode === key ? 'bg-primary text-white' : 'text-primary hover:bg-white')}>
              {key === 'km' ? 'Pojazd' : 'Maszyna'}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {vehicle ? <>
            {field('distance', 'Przebieg (km)', 0.01)}
            {field('hours', 'Praca silnika łącznie (h)', 0.01)}
            {field('reference', 'Norma w ruchu (l/100 km)', 0.01)}
            {field('moving', 'Spalanie w ruchu (l/100 km)')}
            <p className="text-sm sm:col-span-2">Obie wartości dotyczą jazdy bez postojów. Nie wpisuj średniej z całej trasy, która już uwzględnia bieg jałowy.</p>
            <label className="text-sm font-semibold text-primary sm:col-span-2">
              Postój z włączonym silnikiem: {data.idle}% czasu pracy
              <input className="mt-2 block w-full accent-primary" type="range" min="0" max="80" step="1"
                value={data.idle} onChange={event => set('idle', event.target.value)} />
            </label>
            {field('idleRate', 'Bieg jałowy (l/h)')}
          </> : <>
            {field('workNorm', 'Norma pod obciążeniem (l/mth)', 0.01)}
            {field('workRate', 'Faktyczne zużycie pod obciążeniem (l/mth)')}
            <p className="text-sm sm:col-span-2">Obie wartości dotyczą pracy osprzętu. Czas na biegu jałowym podaj osobno.</p>
            {field('workHours', 'Czas pracy osprzętu (mth)')}
            {field('idleHours', 'Czas na biegu jałowym (mth)')}
            <label className="text-sm font-semibold tabular-nums text-primary sm:col-span-2">
              Bieg jałowy: {fmt(share)}% czasu pracy silnika
              <input className="mt-2 block w-full accent-primary" type="range" min="0" max="100" step="1"
                disabled={!totalTicks} value={Math.round(share)} onChange={splitHours} />
            </label>
            {field('machineIdleRate', 'Zużycie na biegu jałowym (l/mth)')}
          </>}
          <Field label="Cena paliwa (zł/l)" value={price} change={setPrice} min={0.01} />
          {vehicle ? <>
            {field('fleet', 'Liczba pojazdów', 1, true)}
            {field('monthly', 'Km na pojazd / miesiąc', 0.01)}
          </> : <>
            {field('machines', 'Liczba maszyn', 1, true)}
            {field('monthlyHours', 'Mth silnika na maszynę / miesiąc', 0.01)}
          </>}
        </div>
        <button type="button" className="mt-5 text-sm font-semibold text-primary underline" onClick={() => { setUsage({ mode: data.mode }); setPrice('7.00') }}>Przywróć dane przykładowe</button>
      </div>
      <div className="min-w-0">
        <output className="block rounded-lg border border-gray-200 bg-white p-5 text-primary tabular-nums shadow-card sm:p-8">
          {!valid(price, 0.01) || Number(price) > 999.99 ? 'Podaj cenę od 0,01 do 999,99 zł/l.' :
            vehicle ? <VehicleReport data={data} price={price} /> :
            <MachineReport data={data} price={price} />}
        </output>
        {!vehicle && <p className="mt-3 text-sm">Szacunek zakłada taki sam udział biegu jałowego i podobne obciążenie maszyn. Nie każdy postój można wyeliminować.</p>}
        {vehicle && <p className="mt-3 text-sm">Szacunek dla floty zakłada podobne trasy i taki sam czas postoju na kilometr. Nie jest gwarancją oszczędności.</p>}
      </div>
      <div className="lg:col-span-2">
        <h3 className="mb-3 text-xl text-primary">Co wpływa na zużycie paliwa?</h3>
        <p className="max-w-3xl">{vehicle ? 'Styl jazdy to tylko jeden z czynników. Porównujemy prędkość, przyspieszenia i hamowania na podobnych trasach, uwzględniając ładunek, pogodę i stan pojazdu. Pracę przystawki odbioru mocy (PTO) rozliczamy osobno, bo postój nie zawsze oznacza bieg jałowy.' : 'Porównuj maszyny wykonujące podobne zadania. Oddziel pracę pod obciążeniem od oczekiwania na załadunek i pracy na biegu jałowym.'}</p>
        <a href="/#contact" className="btn-primary mt-5 inline-flex">Chcę przeanalizować swoją flotę</a>
      </div>
    </>
  )
}
