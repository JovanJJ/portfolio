# Plan izrade Next.js portfolija

**Isporuka** je jedna responzivna stranica, sa šest projekata, interaktivnim primerom kataloga, svetlom i tamnom temom i kontakt formom koja šalje email na serveru. Glavni posetioci su vlasnici web prodavnica, agencije i timovi koji zapošljavaju web developere.

## Kako se meri uspeh

1. Posetilac u prvom ekranu vidi ime, zanimanje, iskustvo i šta Jovan može da preuzme.
2. Iz uvoda jednim klikom otvara projekte ili konkretan primer održavanja prodavnice.
3. Posetilac na telefonu može da promeni boju i veličinu majice, proveri prikazani SKU i iz drugog projekta pređe direktno na kontakt.
4. Tehnički sagovornik može da razlikuje razvoj aplikacije, održavanje prodavnice i lične projekte za učenje.
5. Za zamenu slike ili dodavanje kontakta vlasnik ne menja JSX komponente.

## Redosled

| Faza | Ishod | Zavisi od |
| --- | --- | --- |
| M0 | Popis postojećeg koda, slika i kontakata | Početno stanje |
| M1 | Pokretljiv projekat, tipovi i sadržaj | M0 |
| M2 | Dizajn, navigacija, teme i uvod | M1 |
| M3 | Svih šest projekata i veštine | M1, M2 |
| M4 | Demonstracija održavanja prodavnice | M3 |
| M5 | Kontakt forma i stvarno slanje pošte | M1, M2 |
| M6 | Mobilni prikaz, pristupačnost, SEO i brzina | M2–M5 |
| M7 | Provere i dokumentacija za vlasnika | M6 |

Svaka faza ostavlja projekat u upotrebljivom stanju. Nastavi kroz sve faze bez traženja potvrde za rutinske odluke. Ako neki spoljašnji uslov nedostaje, završi lokalno proverljiv deo i dokumentuj preostali korak.

## M0 · Pregled projekta

- [ ] Pronađi koren aplikacije, postojeće instrukcije i zaključane zavisnosti. Proveri lokalne izmene, glavnu rutu i šta od postojeće stranice treba sačuvati.
- [ ] Pregledaj `images/` iz korena. Popiši imena, formate, dimenzije i odnos stranica. Razdvoji portret, široke prikaze i slike proizvoda. Ne obrađuj slike iz drugih projekata.
- [ ] Proveri koje su javne adrese vlasnika i demo projekata zaista dostupne. Izostavi nepoznate ili neispravne adrese. Ne koristi adresu sa Git commit-a kao javni email.
- [ ] Zabeleži stanje pre izmena i postojeće neuspešne provere, ako ih ima.

**Završeno kada** agent zna gde radi, koje komande pokreće i koje slike i kontakte može da koristi. Nedostajuća slika ili email nisu prepreka za M1.

## M1 · Osnova i podaci

- [ ] Postojeću Next.js aplikaciju nadogradi u skladu s njenom strukturom. Ako postoje samo dokumenti i slike, dodaj App Router, TypeScript, Tailwind i ESLint bez prepisivanja ulaznih fajlova.
- [ ] Učitaj [COPY_EN.md](COPY_EN.md) kao izvor teksta. Prenesi samo JSON sadržaj u lokalni modul. Pripremi mogućnost zamene sa [COPY_SR.md](COPY_SR.md) jednim izborom sadržaja u kodu.
- [ ] Definiši stabilne ključeve projekata, izvore slika, podatke za primer varijanti i javne kontakte po [specifikaciji](TECHNICAL_SPEC.md).
- [ ] Postavi lokalne skripte za proveru tipova, lint, testove i produkcijski build. Ne uvodi usluge koje portfolio ne koristi.

**Završeno kada** aplikacija radi i bez ključa za poštu. Provera podataka odbija duplirane ključeve, pogrešan redosled i nedostajuće tekstove.

## M2 · Prvi ekran i teme

- [ ] Primeni tipografiju, širine, boje i razmake iz [DESIGN.md](DESIGN.md). Napravi header sa imenom, navigacijom, direktnim kontaktom i promenom teme.
- [ ] Postavi portret uz ime, ulogu i uvodni pasus. Učini jasnim oba puta iz uvoda. Na uskom ekranu ne dozvoli da velika slika potisne tekst ispod prvog ekrana.
- [ ] Pri prvom otvaranju poštuj sistemsku temu. Zapamti ručni izbor. Proveri da promena teme i osvežavanje ne izazivaju bljesak ili grešku pri hidrataciji.

**Završeno kada** se stranica pravilno učitava sa obe teme na telefonu i desktopu, glavni linkovi vode do postojećih sekcija i navigacija je dostupna tastaturom.

## M3 · Projekti i veštine

- [ ] Prikaži prva dva projekta jedan ispod drugog preko cele širine sadržaja. Zatim prikaži Local Restaurant, Single Product Website, Soundproof Creations i Monitor Invoice istim redom.
- [ ] Za svaki projekat prikaži naziv, vrstu rada, kratko objašnjenje, tehnologije, lokalnu sliku i dostupne linkove. Dodatne informacije postavi u pristupačan `details` kad bi zatrpale stranicu.
- [ ] Izdvoji tok rada servisera, vezu kataloga i koda na Velikoj Moravi, Stripe webhook događaje i put od tajmera do PDF fakture u Monitor Invoice.
- [ ] Veštine grupiši oko konkretnih zadataka i poveži ih sa projektima. Ukloni sve privremene oznake ili izmišljene pokazatelje uspeha iz javnog teksta.

**Završeno kada** su svih šest radova čitljivi i bez otvaranja detalja, a lični projekti i projekat u razvoju imaju odgovarajuće oznake.

## M4 · Održavanje prodavnice

- [ ] Ugradi `#store-maintenance` unutar Velike Morave, pre restorana. Dodaj jedan primer majice sa izborom tri boje, tri veličine i dva pogleda.
- [ ] Izvedi šifru i sliku iz trenutnog izbora. Omogući promenu veličine bez vraćanja boje na početnu vrednost. Promena pogleda zadržava SKU.
- [ ] Ispod prikaži tri kratka opisa rada iz `catalog.tasks`. Koristi link do forme sa već postojećim tekstom `nav.contact`.
- [ ] Obeleži podatke kao primer. Ne uvodi kupovinu, cene, plaćanja ni lažne zalihe. Dozvoli zamenu svih slika bez promene logike.

**Završeno kada** test prolazi za svih devet kombinacija i oba pogleda. Čak i sa jednim ponovljenim placeholderom, naziv boje, veličina, pogled i SKU čitljivi su i međusobno usklađeni.

## M5 · Kontakt i slanje emaila

- [ ] Prikaži ime, email, poruku i dugme za slanje. Pored forme prikaži potvrđene načine direktnog kontakta.
- [ ] Na serveru validiraj, ograniči broj zahteva i pošalji tekstualnu poruku preko konfigurisanog servisa. Postavi primaoca na serveru, a adresu posetioca kao `replyTo`.
- [ ] Proveri neuspeh, čekanje, dupli klik, nedostajuću konfiguraciju i uspeh preko testne zamene. Pri grešci sačuvaj unete podatke.
- [ ] Dokumentuj potrebne promenljive u `.env.example` i README-u bez pravih tajni.

**Završeno kada** lokalni testovi razlikuju prihvaćenu poruku od greške i nedostupne usluge. Potvrda stvarne isporuke je zasebna provera pre objave.

## M6 · Kvalitet prikaza

- [ ] Testiraj širine 320, 390, 768, 1024 i 1440 px. Pregledaj obe teme, duge naslove, raspored fotografija i formu u stanju greške.
- [ ] Proveri navigaciju tastaturom, čitač ekrana za promene varijanti i forme, kontrast, zum i smanjenu animaciju.
- [ ] Dodaj metapodatke, tačan jezik dokumenta i lokalne slike sa rezervisanim dimenzijama. Dodaj kanonsku adresu tek kada je potvrđena produkcijska adresa.
- [ ] Izmeri mobilne performanse na produkcijskom buildu. Reši najveće uzroke sporog učitavanja i pomeranja sadržaja.

**Završeno kada** nema horizontalnog skrolovanja, pokvarenih slika, sakrivenih klikabilnih elemenata, grešaka u konzoli ili nedostupnih ključnih funkcija.

## M7 · Provera i predaja

- [ ] Prođi [QA_CHECKLIST.md](QA_CHECKLIST.md). Pokreni lint, proveru tipova, testove i produkcijski build. Zatim pokreni produkcijski prikaz i ponovi najvažnije putanje.
- [ ] U README dodaj komande za instalaciju i pokretanje, izbor jezika, tabelu slika, konfiguraciju forme, zamenu kontakata i postupak provere isporuke.
- [ ] Navedi tačne rezultate i odvoji provereno od neproverenog. Nemoj izjednačiti lokalno uspešan build sa spremnošću za javnu objavu.
- [ ] Izdvoji šta vlasnik može kasnije da zameni i gde. Ne traži javnu objavu ili slanje probnih poruka da bi završio lokalnu implementaciju.

**Završeno kada** drugi developer može da pokrene projekat prema README-u, zameni portret i jednu sliku majice, doda potvrđeni kontakt i ponovi provere bez menjanja komponenti.
