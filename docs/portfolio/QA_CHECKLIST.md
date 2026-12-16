# Provere pre predaje

Ovo je kontrolna lista za buduću implementaciju. Obeleži samo ono što je zaista provereno. U završnom izveštaju razlikuj prolaz, neuspeh i neprovereno stanje.

## 1. Sadržaj

- [ ] Jedan `h1` sa imenom Jovan Jovanović. Uvod je kratak i vidljiv uz portret. Jasno se vide iskustvo, rad na aplikacijama i održavanje online prodavnica.
- [ ] Tačno šest projektnih članaka, bez duplikata. Očekivani niz je `hvac-saas`, `velika-morava`, `local-restaurant`, `single-product`, `soundproof-creations`, `monitor-invoice`.
- [ ] Prvi projekat nema tvrdnje o funkcijama koje su samo u planu. Drugi sadrži temu, slike, dizajn za štampu, upravljanje katalogom i proveru kupovine.
- [ ] Restoran je treći i pominje dva jezika. Single Product predstavlja učenje Stripe integracije. Soundproof prikazuje administraciju proizvoda i bloga. Monitor Invoice povezuje tajmer, serversku logiku, bazu i PDF.
- [ ] Nema fiktivnih klijenata, statistika, izmišljenih poslovnih rezultata ili demo adresa.
- [ ] EN i SR izvori imaju iste ključeve i ID-jeve. Nema istovremeno prikazanih prevoda. Privremeno prebaci aktivni sadržaj na srpski, proveri duže nazive i vrati izabrani podrazumevani jezik.

## 2. Interakcije na stranici

- [ ] Linkovi iz uvoda vode na `#projects` i `#store-maintenance`. Navigacija i povratak na vrh rade bez prekrivanja naslova.
- [ ] Jedan klik na kontakt iz prikaza prodavnice vodi do forme. Tastaturom se pristupa svim kontrolama i detaljima projekta. Fokus je vidljiv i smisleno poređan.
- [ ] Bez ranijeg izbora tema prati sistem. Promena teme se pamti posle osvežavanja. Stranica ostaje upotrebljiva kada je čuvanje izbora blokirano.
- [ ] Slike ne menjaju boju u dark modu. Nema zahteva za spoljne placeholder servise, `404`, razvučenih prikaza ili skokova rasporeda.
- [ ] U testnoj kopiji proveri rad sa jednom zajedničkom slikom, različitim slikama i praznim folderom. Na nedostajućem ključu proveri statički okvir bez greške pri buildu.

## 3. Primer varijanti

Automatizuj proveru svih 3 × 3 × 2 stanja. Devet različitih SKU oznaka i šest logičkih ključeva slika važe i kada se za više prikaza koristi isti placeholder.

| Radnja redom | Očekivana šifra | Očekivani ključ slike |
| --- | --- | --- |
| Otvori primer | `DEMO-STU-BLK-M` | `shirts.black.front` |
| Izaberi L | `DEMO-STU-BLK-L` | `shirts.black.front` |
| Izaberi maslinastu boju | `DEMO-STU-OLV-L` | `shirts.olive.front` |
| Pogledaj poleđinu | `DEMO-STU-OLV-L` | `shirts.olive.back` |
| Izaberi belu | `DEMO-STU-WHT-L` | `shirts.white.back` |
| Izaberi XL | `DEMO-STU-WHT-XL` | `shirts.white.back` |

- [ ] Promena boje ostavlja veličinu i pogled. Promena veličine ne učitava novu fotografiju. Promena pogleda ne menja SKU.
- [ ] Sve kontrolne grupe imaju tekstualne nazive i reaguju na tastaturu. Izbor se razume i bez razlikovanja boja. Primer nema cenu, prava dugmad za kupovinu ili mrežne pozive prodavnici.

## 4. Forma

| Slučaj | Očekivano ponašanje |
| --- | --- |
| Nedostaje jedna serverska promenljiva | Build prolazi. Forma prikazuje nedostupnost. Nema zahteva prema servisu. |
| Prazno ime ili samo razmaci, neispravan email, poruka od 9 znakova | Jasna lokalizovana greška, bez slanja. |
| Ime sa dijakriticima, validna adresa, poruka od 10 ili 3000 znakova | Testna zamena prihvata zahtev. |
| Poruka od 3001 znaka ili nedozvoljeni prelom reda u emailu | Serverska validacija odbija zahtev i pri zaobilaženju UI provere. |
| Dvostruk klik ili Enter dok traje slanje | Jedan zahtev u toku, dugme ima stanje čekanja. |
| Popunjen honeypot ili prekoračen limit | Nema slanja. Korisnik ne dobija detalje zaštite. |
| Provider vrati objekat greške, izuzetak ili istekne vreme | Nema lažnog uspeha. Podaci ostaju u formi i korisnik može ponovo da pokuša. |
| Provider potvrdi prihvatanje | Jedna potvrda uspeha, polja se prazne, adresa posetioca je `replyTo`. |
| Nema potvrđenog javnog emaila ili LinkedIna | Ne prikazuj odgovarajući link. GitHub ostaje vidljiv. |

- [ ] Klijentski bundle, HTML, odgovori i logovi ne otkrivaju tajne ni privatnog primaoca. Testiraj sa izmišljenim vrednostima i bez pristupa stvarnim proizvodnim podacima.
- [ ] Zasebno evidentiraj da li su potvrđeni prijem poruke u stvarnom sandučetu, funkcija odgovora i zaštita od prečestog slanja na ciljnom hostingu.

## 5. Završne provere

- [ ] Pokreni komande iz `package.json` postojećim menadžerom paketa. Ako je projekat nov, obezbedi `lint`, `typecheck`, `test`, `build` i `start`. Zabeleži tačne rezultate. Build ne zamenjuje lint i testove.
- [ ] Pregledaj obe teme na 320, 390, 768, 1024 i 1440 px. Proveri i zum od 200%, smanjeno kretanje i duge reči u linkovima. Nema horizontalnog prelivanja ni grešaka u konzoli.
- [ ] Na pregledima potvrdi kontrast od najmanje 4,5 prema 1 za običan tekst, 3 prema 1 za veliki tekst i 3 prema 1 za važne vizuelne granice kontrola.
- [ ] Izmeri mobilni prikaz produkcijskog builda ako su alati dostupni. Zabeleži stvarne rezultate, uslove merenja i očigledne uzroke velikih pomeranja ili sporog prvog prikaza.
- [ ] Dokumentuj koje slike su privremene, koji linkovi su potvrđeni i šta zavisi od konfiguracije. Uporedi završni diff sa početnim stanjem i proveri da tajne nisu u kodu.
- [ ] Kratko navedi kako pokrenuti sajt, gde promeniti sadržaj i slike, koje su provere prošle i šta još treba pre objave.
