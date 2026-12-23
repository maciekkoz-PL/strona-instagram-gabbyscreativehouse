# Gabby's Creative House

Strona dla Gabby's Creative House: ręcznie robione ciasteczka z fondantu i babeczki, Colchester.
Wersja na prezentację: strona główna, kreator ciastek, malowanie i przykładowy sklep. Angielski z przełącznikiem na polski.

## Co gdzie jest

- `site/`: gotowa strona (zwykły HTML, CSS i JavaScript, bez budowania)
- `site/js/data.js`: produkty, okazje i **ceny (przykładowe, w pensach)**
- `site/js/cookie.js`: rysuje ciasteczka z fondantu w kreatorze
- `site/js/hero.js`: litery do gryzienia i spadające ciasteczka
- `site/js/paint.js`: malowanie
- `site/img/`: zdjęcia wycięte ze zrzutów z Instagrama; do podmiany na oryginały pod tymi samymi nazwami
- `site/img/cut/`: pojedyncze ciasteczka bez tła

## Do uzupełnienia przez Gabi

Ceny, składniki i alergeny, ile wcześniej zamawiać, zasady odbioru i dostawy, zgoda na użycie zdjęć.
Po akceptacji usuń `<meta name="robots" content="noindex">` z `site/index.html`, żeby Google mogło znaleźć stronę.

## Podgląd lokalny

`npx serve site`
