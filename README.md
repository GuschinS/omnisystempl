# OMNI System | osgps.pl

Polska strona firmowa (React, Vite, Tailwind). Repozytorium obejmuje
https://osgps.pl/, /forguard-wialon/ i /polityka-prywatnosci/, bez subdomen.
Strony mają własne pliki HTML i wspólny kod w vite-project/src.

## Praca lokalna

Node.js 22 LTS (co najmniej 22.13 w linii 22), npm. Po sklonowaniu repozytorium:

~~~sh
cd vite-project
npm ci
npm run dev -- --port 5177
~~~

Otwórz http://localhost:5177/. Przed publikacją:

~~~sh
npm run lint
npm run build
npm run preview
~~~

Sprawdź wszystkie strony i nawigację mobilną. Podgląd Vite nie interpretuje
reguł Apache z public/.htaccess. GitHub Actions sprawdza instalację, lint,
build i pliki wynikowe po push i przy pull requestach. Nie publikuje strony.

## Testy po zbudowaniu dist

Wymagany Google Chrome i wolny port 4173. Uruchamiaj kolejno:

- `npm test`: Playwright, 390 i 1440 px, menu, FAQ, obrazy, linki
  wewnętrzne i formularz z przechwyceniem POST bez wysyłki.
- `npm run quality`: Lighthouse dla obu stron (wydajność min. 75,
  dostępność 85, SEO 90). Raporty JSON w test-results do kolejnego testu.
- `npm run links`: zewnętrzne adresy HTTPS. Osobny workflow External links
  działa w poniedziałki i na żądanie. Sprawdź ręcznie błędy 403 i 429.

## Publikacja i odtworzenie

Produkcja działa na hostingu Apache, nie na GitHub Pages. Historyczna
gałąź gh-pages nie służy do publikacji. Wymagana oddzielna zgoda na wdrożenie.
Używaj czystego klonu sprawdzonego commitu i poleceń powyżej.
Ustaw HOST na zatwierdzony alias SSH, sprawdź katalog domeny i wolne miejsce.
Z katalogu vite-project wykonaj kopię poza katalogiem publicznym i symulację:

~~~sh
dest="${HOST:?Ustaw HOST}:/home/vh11682/osgps.pl/"
backup=$(mktemp -d)
echo "$backup"
rsync -a "$dest" "$backup/"
rsync -avnc dist/ "$dest"
~~~

Po sprawdzeniu kopii i listy zmian opublikuj zawartość dist razem z .htaccess:

~~~sh
rsync -avc dist/ "$dest"
~~~

Nie używaj --delete. Sprawdź HTTPS, wszystkie strony, obrazy, robots.txt,
sitemap.xml i formularz. Zapisz SHA wdrożenia i zabezpiecz kopię poza repo.
W razie problemów sprawdź różnice (rsync -avnc "$backup/" "$dest"),
a następnie przywróć pliki poleceniem rsync -avc "$backup/" "$dest".
Nowe pliki pozostaną na serwerze. Bez kopii zbuduj poprzedni sprawdzony
commit w osobnym klonie i powtórz procedurę.

## Kontakt

src/components/ContactForm.jsx wysyła POST do https://formspree.io/f/xgvkjdjr
również w podglądzie lokalnym. Pola: name, email, message; _gotcha ma być
puste. Polityka CSP musi dopuszczać formspree.io w form-action.
Adres odbiorcy jest w panelu Formspree, nie w repozytorium.
Po uzgodnieniu wyślij oznaczoną wiadomość testową, sprawdź Submissions,
ustawienia powiadomień, skrzynkę odbiorcy oraz spam. Sam sukces HTTP
nie potwierdza dostarczenia e-maila.
