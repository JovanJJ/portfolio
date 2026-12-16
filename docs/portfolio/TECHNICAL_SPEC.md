# Tehnička specifikacija

## Arhitektura portfolija

Koristi Next.js App Router, TypeScript sa strogim tipovima, Tailwind CSS i semantički HTML. Prilagodi putanje već postojećem `src/` ili korenskom `app/` rasporedu. Ne uvodi još jedan ruter ili paralelnu aplikaciju. Ako u korenu već postoje dokumenti i slike, sačuvaj ih pri inicijalizaciji. Nemoj pokrenuti generator koji bi ih prepisao. Proveri kompatibilnost sintakse sa verzijama iz ciljnog projekta.

| Predloženo mesto | Odgovornost |
| --- | --- |
| `src/app/layout.tsx` | Jezik dokumenta, font, inicijalna tema, metadata |
| `src/app/page.tsx` | Sastavljanje jedne stranice i redosled sekcija |
| `src/app/globals.css` | Promenljive tema, tipografija, fokus, smanjeno kretanje |
| `src/content/en.json` i `src/content/sr.json` | JSON blokovi iz COPY dokumenata, bez Markdown oznaka |
| `src/content/site.ts` | Izbor jednog jezika, javni kontakti, nav linkovi i adrese projekata |
| `src/content/projects.ts` | Stabilni ID-jevi, redosled, tehnologije, opcioni linkovi |
| `src/content/images.ts` | Jedino mesto sa stvarnim putanjama lokalnih slika |
| `src/components/` | Header, Hero, ProjectList, ProjectArticle, Skills, Contact i ostali prikazi |
| `src/components/StoreExample.tsx` | Klijentska kontrola boje, veličine i pogleda |
| `src/lib/catalog.ts` | Čiste funkcije za SKU i ključ slike, bez mreže i stanja |
| `src/app/actions/contact.ts` | Serverska validacija i poziv servisa za email |
| `src/lib/server/mail.ts` | Serverska konfiguracija i izolovan adapter za slanje |
| `tests/` | Testovi podataka, varijanti, forme i najvažnijih korisničkih tokova |

Serverske komponente podrazumevaj za uvod, radove, tekst i veštine. Klijentski JavaScript ograniči na promenu teme, primer artikla i interaktivni deo forme. Ne učitavaj Markdown u pregledaču. Serverska obrada forme zahteva okruženje koje izvršava Next.js serverski kod. Bez statičkog izvoza celog sajta ako je slanje u Server Action funkciji.

## Sadržaj i navigacija

- Aktivni jezik u jednom modulu počinje kao `en`. Srpski izvor je `sr.json`, a HTML jezik je `sr-Latn`. Prikaži jednu varijantu sajta. Ne uvodi prevodioca, zasebne rute ili automatsko preusmeravanje po lokaciji.
- Koristi redosled iz tabele. Definiši `ProjectId` kao uniju ključeva. Spoji tekst, tehnologije, slike i opcione adrese preko `id`, nikada preko naslova, naziva slike ili mesta u nizu.
- Veze vode na `#top`, `#projects`, `#store-maintenance`, `#skills` i `#contact`. Za preskakanje navigacije koristi `#main`. Svaki ID mora postojati jednom. Svakom radu dodeli njegov `id`.
- Nazivi su javni, a interni ključevi ostaju stabilni pri prevodu. Uloge, statusi i sažeci dolaze iz `COPY_EN.md` ili `COPY_SR.md`. Prazan `learning` ne generiše naslov ni dodatni prostor.

| Red | ID | Tehnologije koje treba prikazati |
| --- | --- | --- |
| 1 | `hvac-saas` | Next.js App Router, TypeScript, PostgreSQL, Supabase, Docker |
| 2 | `velika-morava` | WordPress, WooCommerce, PHP, JavaScript, Tailwind CSS |
| 3 | `local-restaurant` | Next.js, Framer Motion, PostgreSQL, Tailwind CSS |
| 4 | `single-product` | Next.js Server Actions, Stripe API, Webhooks, PostgreSQL, REST API |
| 5 | `soundproof-creations` | Next.js, PostgreSQL, Server Actions, REST API |
| 6 | `monitor-invoice` | React, Next.js Server Actions, NextAuth, MongoDB, REST API, Gmail |

Dugačke spiskove tehnologija prikaži kao čitljive redove koji se prelamaju. Tehnologije predstavljaju prikazane radove. Portfolio ne treba da instalira Stripe, Supabase, WordPress, Framer Motion ili Gmail integraciju samo zbog tog teksta.

## Grupe veština

| Ključ | Sadržaj |
| --- | --- |
| `skills.frontend` | React, Next.js, JavaScript, TypeScript, HTML, CSS, Tailwind CSS |
| `skills.backend` | Node.js, Express, PHP, REST API, Next.js Server Actions, Stripe webhooks |
| `skills.store` | WordPress, WooCommerce i lokalizovana rečenica `skills.operations` |
| `skills.data` | MongoDB, PostgreSQL, MySQL, Supabase, Git, Linux, Apache, Docker |

U okviru grupe za backend diskretno navedi oba skupa tehnologija, `MERN` (MongoDB, Express, React, Node.js) i `LAMP` (Linux, Apache, MySQL, PHP). Ne pripisuj svaki alat svakom projektu. Ne predstavljaj osnovno znanje baza kao ekspertsko. Na kraju odvojeno prikaži `skills.ai` i `skills.languages`.

## Slike iz korena projekta

Ulazni direktorijum je `<project-root>/images/`. Konkretna imena fajlova nisu unapred poznata. Koristi lokalne statičke importe u `images.ts` sa tačnim velikim i malim slovima. Ako koristiš `src/content/images.ts`, relativna putanja do izvora počinje sa `../../images/`. Koren `images/` nije automatski javna URL putanja `/images/`.

| Ključ u mapi | Namena | Odnos i način prikaza |
| --- | --- | --- |
| `portrait` | Portret autora | 4:5, `cover` uz podesiv fokus |
| `projects["hvac-saas"]` | Prikaz aplikacije za servisere | 16:10, `contain` |
| `projects["velika-morava"]` | Široki prikaz prodavnice | 16:10, `contain` |
| `projects["local-restaurant"]` | Prikaz restorana | 16:10, `contain` |
| `projects["single-product"]` | Stranica jednog proizvoda | 16:10, `contain` |
| `projects["soundproof-creations"]` | Katalog ili administracija | 16:10, `contain` |
| `projects["monitor-invoice"]` | Tajmer ili izrada fakture | 16:10, `contain` |
| `shirts.white.front` i `shirts.white.back` | Bela majica | 3:4, `contain` |
| `shirts.black.front` i `shirts.black.back` | Crna majica | 3:4, `contain` |
| `shirts.olive.front` i `shirts.olive.back` | Maslinasta majica | 3:4, `contain` |

Ukupno postoji 13 logičkih mesta. Jedna privremena slika može popuniti više mesta.

1. Ako postoje prikladne slike, uvezi samo izabrane fajlove. Ne izlaži ceo direktorijum i ne preimenuj originale. Koristi `next/image`, odgovarajući `sizes` i rezervisani okvir. Učitaj unapred samo sliku koja je stvarno bitna za prvi ekran.
2. Ako nema dovoljno slika, ponovo upotrebi lokalni placeholder sličnih proporcija. Ne generiši nove boje CSS filterom. Bez dostupnih slika definiši `null` umesto nepostojećeg importa. Prikaži uredan okvir istih dimenzija sa već postojećim imenom projekta ili inicijalima. Prijavi nedostajuće ključeve vlasniku.
3. Uz svaki unos čuvaj da li je privremen i opcioni opis. Za dekorativni placeholder uz vidljiv naslov koristi `alt=""`. Za pravu fotografiju unesi opis onoga što se zaista vidi. Ako nema odgovarajućeg prikaza na slici, ne tvrdi suprotno u alternativnom tekstu.
4. Za kasniju zamenu vlasnik kopira sliku u `images/`, promeni jedan import ili putanju u mapi, podesi opis i isključi oznaku privremene slike. Ponovo pokrene build. Istezanje i sečenje screenshotova nisu prihvatljivi. Za stvarne majice cilj je 1086 × 1448 px, WebP, ista pozadina i dosledna štampa.
5. U README navedi stvarna imena fajlova i mapiranje. Promenu potvrdi zamenom jednog mapiranog izvora na testnoj kopiji bez izmene JSX-a.

## Funkcionalni primer kataloga

Podaci su sintetički za demonstraciju, odvojeni od stvarne prodavnice. Predmet je majica sa motivom štuke. Veličine u primeru su `M`, `L` i `XL`. Pogledi su `front` i `back`. Početni izbor je `black / M / front`.

| ID boje | Uzorak | Oznaka u demonstraciji |
| --- | --- | --- |
| `white` | `#ECE9ED` | `WHT` |
| `black` | `#171617` | `BLK` |
| `olive` | `#454029` | `OLV` |

- Čuvaj samo `color`, `size` i `view`. Izvedi šifru kao `DEMO-STU-{oznaka boje}-{veličina}`. Na primer, `DEMO-STU-BLK-M`. Ne snimaj zasebno izračunati SKU u stanje.
- Izvor slike je `shirts[color][view]`. Veličina menja SKU, boja menja SKU i ključ slike, pogled menja samo ključ slike. Izbor jedne dimenzije ne resetuje druge dve.
- Tekstualni rezime sadrži lokalizovani naziv boje, veličinu, pogled i SKU. Prikaži oznaku `catalog.notice` i na telefonu. Izbor ne poziva prodavnicu, ne kreira korpu i ne prikuplja podatke.
- U kodu portfolija ne ugrađuj admin naloge, stvarne kupce, cenovnike, podatke firme ili poverljive snimke ekrana.

## Javni linkovi

| Mesto | Vrednost ili uslov |
| --- | --- |
| GitHub | [github.com/JovanJJ](https://github.com/JovanJJ) je poznati profil vlasnika. Prikaži ga pored forme. |
| LinkedIn | Unesi punu potvrđenu HTTPS adresu profila ili izostavi link. |
| Direktan email | Koristi odobrenu javnu Gmail ili drugu email adresu u `mailto:` linku. Prikaži adresu čitljivo, uz ikonicu ako je potrebna. |
| Local Restaurant | Kandidat za demo je [local-restaurant-brown.vercel.app/sr](https://local-restaurant-brown.vercel.app/sr). Proveri da vodi do pravog sajta. |
| Monitor Invoice | Kandidat za demo je [monitor-invoice.vercel.app](https://monitor-invoice.vercel.app/). Proveri dostupnost javne stranice pre prikaza. |
| Ostali demo i repo linkovi | Početna vrednost je `null`. Ne zaključuj putanju na osnovu imena projekta. |

Ako URL ne možeš da potvrdiš ili vodi na nepostojeći projekat, sakrij odgovarajuću akciju. Ne ostavljaj prazan `href`, neaktivnu ikonu ili oznaku „Coming soon“. Spoljnim linkovima otvorenim u novoj kartici dodaj odgovarajući `rel`. Za javne adrese dovoljna je konfiguracija u `site.ts`. Imejl za prijem nije automatski javna adresa.

## Email kontakt forma

Implementiraj jednu javnu Server Action funkciju i mali serverski adapter za slanje. Ako postoji ispravan servis za email, zadrži ga. Ako ga nema, predloženi adapter je Resend. Za stvarno slanje preko tog servisa potrebni su konfigurisan nalog, API ključ i odobreni pošiljalac na verifikovanom domenu. Gmail može biti prijemno sanduče. Nije potrebno da posetilac koristi Gmail ili da se prijavljuje.

### Konfiguracija

U `.env.example` navedi samo prazne serverske vrednosti i objašnjenja. Prave vrednosti idu u ignorisani `.env.local` ili upravljanje tajnama na hostingu. Ne koristi `NEXT_PUBLIC_` za tajne ili privatnog primaoca.

```dotenv
RESEND_API_KEY=
CONTACT_FROM=
CONTACT_TO=
```

- `CONTACT_FROM` je fiksna adresa autorizovanog pošiljaoca. `CONTACT_TO` je fiksni vlasnikov prijemni email. Adresa posetioca sme biti samo `replyTo`. Ne dozvoli klijentu izbor primaoca, pošiljaoca ili proizvoljnih zaglavlja.
- Javni GitHub, LinkedIn, `publicEmail` i eventualna adresa sajta su zasebne vrednosti u `site.ts`. Na klijent nikada ne prosleđuj serversku konfiguraciju. Dovoljan je indikator dostupnosti forme.
- Ne inicijalizuj servis na način koji ruši produkcijski build bez tajni. Ako konfiguracija nedostaje, prikaži `contact.unavailable`, onemogući slanje, zadrži direktne kontakte i dokumentuj šta nedostaje. Ručni poziv serverske akcije mora vratiti isto stanje.

### Obrada zahteva

1. Forma sadrži vidljive oznake za `name`, `email` i `message`. Sva polja su obavezna. Koristi `autocomplete="name"` i `autocomplete="email"`, vidljivi fokus i odgovarajuće tipove. Ne zahtevaj telefon ili budžet.
2. Na serveru prihvati samo tekst, ukloni spoljašnje razmake i proveri ime od 1 do 80 znakova, validan email do 254 znaka i poruku od 10 do 3000 znakova. Prihvati Unicode imena. Odbij prelome reda u imenu i emailu. Sadržaj poruke šalji kao običan tekst sa fiksnim naslovom.
3. Dodaj skriveno honeypot polje izvan tab redosleda i zaštitu od prečestih zahteva. Predlog je do 5 slanja u 10 minuta po pouzdanom identifikatoru izvora. Koristi zaštitu hostinga ili deljeni brojač za više instanci. Memorijski limiter je samo lokalna provera. Ne veruj proizvoljnom prosleđenom IP zaglavlju. Dokumentuj koji oblik zaštite je primenjen i koje podešavanje preostaje na hostingu.
4. Koristi `useActionState` ako ga instalirana verzija podržava. Ne dozvoli drugi zahtev dok prvi traje. Obezbedi razumno vremensko ograničenje. Bez automatskog ponovnog slanja posle isteka vremena.
5. Prikaži `success` samo kada servis potvrdi prihvatanje poruke bez greške. Proveri i vraćeni objekat greške i izuzetak. Očisti polja tek posle uspeha. U svim greškama zadrži unos kroz kontrolisana polja ili povratnu vrednost stanja. Prikaži korisnu poruku uz polje i sažetu najavu u živom regionu.
6. Loguj samo tehnički status bez sadržaja poruke, email adrese, API ključeva i sirovih grešaka servisa. Ne čuvaj poruke u bazi ili lokalnoj memoriji pregledača.
7. Testiraj server sa zamenom za servis. Tek uz nalog vlasnika pošalji kontrolisanu probnu poruku i potvrdi prijem i odgovor. Ako to nije provereno, navedi da je stvarna isporuka neproverena.

## Referentna dokumentacija

- [Next.js i lokalne slike](https://nextjs.org/docs/app/getting-started/images)
- [Next.js forme i Server Actions](https://nextjs.org/docs/app/guides/forms)
- [Next.js promenljive okruženja](https://nextjs.org/docs/app/guides/environment-variables)
- [Resend integracija za Next.js](https://resend.com/docs/send-with-nextjs)

Proveri sintaksu prema instaliranim verzijama. Poveži testove sa ugovorom ponašanja iz ovog dokumenta, bez oslanjanja na specifičan naziv biblioteke ili providera.
