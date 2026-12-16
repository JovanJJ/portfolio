# Dizajn i ponašanje stranice

## Osnovna ideja

Stranica treba da liči na uredan izbor radova samostalnog developera. Glavnu ulogu imaju ime, kratak tekst, fotografija i veliki prikazi rada. Koristi jasnu hijerarhiju naslova, dovoljno praznog prostora i tanke razdelne linije. Ostavi jedan naglasak u boji za linkove, aktivne kontrole i primarno dugme.

Izostavi pozadinske šare, neonske prelaze, staklene kartice, animirano kucanje, procente znanja, trake sa logotipima koji se beskonačno pomeraju i ponovljena dugmad bez odredišta. Sajt treba da deluje završeno i kada su slike još privremene.

## Stil

| CSS promenljiva | Svetla tema | Tamna tema | Upotreba |
| --- | --- | --- | --- |
| `--bg` | `#FAFAF8` | `#101518` | Pozadina stranice |
| `--surface` | `#FFFFFF` | `#182024` | Forma, kontrole i podloga prikaza |
| `--text` | `#172125` | `#F1F5F3` | Naslovi i glavni tekst |
| `--muted` | `#4B5C61` | `#B7C5C8` | Prateći tekst i tehnologije |
| `--line` | `#D7DFDE` | `#324044` | Dekorativne razdelne linije |
| `--control` | `#748487` | `#798F95` | Vidljiva granica polja i neaktivnih kontrola |
| `--accent` | `#006559` | `#71DFCA` | Linkovi i primarno dugme |
| `--on-accent` | `#FFFFFF` | `#102622` | Tekst na primarnom dugmetu |
| `--focus` | `#155BC0` | `#9EC6FF` | Fokus tastature |
| `--error` | `#A32625` | `#FFAAA4` | Greške, uvek uz poruku |

- Jedan čitak sans-serif sa podrškom za č, ć, ž, š i đ. Prednost ima postojeći lokalni font, zatim Inter ako je već dostupan, zatim sistemski font. Puni tekst 16–18 px uz prored 1,5–1,65. Ime 40–78 px preko `clamp()`. Naslovi sekcija 30–44 px. Sitne oznake 14 px. Monospace je rezervisan za SKU.
- Maksimalna širina sadržaja oko 1120 px. Bočne margine najmanje 20 px na telefonu i 40–64 px na većim ekranima. Razmak sekcija 64–104 px. Razmak povezanih elemenata 8–24 px. Tekstualni pasusi do približno 65 karaktera po redu.
- Zaobljenja 8–14 px na slikama, poljima i dugmadima. Ne stavljaj svaku celinu u okvir. Slike i naslove vizuelno grupiši poravnanjem i razmakom.
- Klikabilni elementi ciljaju bar 44 × 44 px. Linkovi u tekstu su podvučeni. Fokus je obris širine najmanje 2 px sa razmakom. U svim stanjima proveri kontrast teksta i granica kontrola.
- Trajanje diskretnih prelaza 120–200 ms. Poštuj `prefers-reduced-motion`. Sadržaj je vidljiv od prvog prikaza i bez pokretanja animacije.

## Raspored od vrha ka dnu

### 1. Zaglavlje

Levo tekstualni potpis `Jovan Jovanović` ili `JJ` sa jasnim pristupačnim nazivom koji vodi na `#top`. Desno su linkovi `#projects`, `#store-maintenance`, `#skills` i `#contact`, pa kontrola teme. Kontakt ostaje lako uočljiv. Ako navigacija na telefonu ne može da stane, ostavi potpis, kontakt i temu u prvom redu, a preostala tri linka rasporedi u drugi red sa prelamanjem. Izbegni skriveni meni ako nije neophodan.

Dodaj link za preskakanje navigacije. Kod fiksnog zaglavlja primeni odgovarajući `scroll-margin-top` na sekcije. Fokus na odredištu ne sme završiti ispod zaglavlja.

### 2. Uvod uz portret

Na desktopu postavi tekst levo, portret odnosa 4:5 desno, maksimalne širine oko 340 px. Na širokom ekranu portret zauzima približno trećinu raspoložive širine. Prikaži ulogu iznad imena, ime kao jedini `h1`, zatim iskustvo i lokaciju u jednom kratkom redu. Ispod ide `hero.intro`, puno dugme za projekte i podvučeni link za održavanje.

Na telefonu prikaži manji portret širine 88–112 px uz ulogu ili iznad imena. Tekst i oba linka imaju prioritet. Dozvoli prelom imena bez skraćivanja. Ne zaključavaj uvod na visinu ekrana. Na 1440 × 900 px treba da se nazire početak projekata.

### 3. Projekti

- `#projects` ima `h2`. Svaki rad je `article` sa `h3`. Redosled u DOM-u je isti kao vizuelni. Naslov, sažetak i status ostaju dostupni bez hovera ili otvaranja modala.
- **01 HVAC SaaS.** Širok prikaz aplikacije uz opis. Koristi raspored oko 55/45. Sažetak prati kratak opis toka od kancelarije do terena. Prikaz aplikacije zadrži čitljivim, sa `object-fit: contain`. Za stvarni snimak koristi testne podatke.
- **02 Velika Morava Online.** Ispod prvog rada ponovi širinu i ritam. Prikaži sažetak i široki prikaz prodavnice, pa neposredno ispod demonstraciju kataloga. Obe celine su jedan projekat sa jednim naslovom.
- **03–06.** Slede Local Restaurant i Single Product Website u prvom paru, zatim Soundproof Creations i Monitor Invoice. Na desktopu koristi dve kolone, na telefonu jednu. Svaki rad ima široku sliku odnosa 16:10, vrstu projekta, naslov, podnaslov, sažetak i kratak red tehnologija. Dodatne detalje i iskustvo iz učenja postavi u izvorni `details/summary`.
- Između radova koristi prazninu ili tanku liniju. Linkove za demo i kod prikaži samo kad imaju provereno odredište. Ako nema spoljnog linka, dovoljan je dostupan opis rada.
- Za lične projekte koristi diskretnu tekstualnu oznaku iz `type`. Ista pažnja prema tipografiji, prikazu i funkcionalnosti treba da važi za svih šest radova.

### 4. Primer održavanja prodavnice

Sekcija `#store-maintenance` je u drugom projektu. Daj joj svetliju ili tamniju podlogu `--surface`, tanku liniju i dovoljno prostora. Naslov, uvod i oznaka primera dolaze iz `catalog`. Posetilac treba da razume zadatak i pre interakcije.

1. Levo postavi jednu fotografiju majice formata 3:4, bez odsecanja rukava i štampe. Desno postavi naziv artikla, izbor boje, veličine i pogleda, pa istaknut SKU. Na telefonu slika ide iznad kontrola u istom redosledu čitanja.
2. Prikaži naziv boje uz uzorak tkanine. Koristi izvorne radio kontrole sa `fieldset` i `legend` ili ponašanje istog kvaliteta. Izbor se vidi po obrisu i oznaci, čak i bez boje. Bela majica mora biti prepoznatljiva u obe teme.
3. Posle izbora odmah zameni tačnu sliku i tekstualni rezime selekcije. U jednom diskretnom `aria-live="polite"` regionu objavi naziv boje, veličinu, pogled i šifru. Fokus ostaje na kontroli.
4. Ispod prikaži tri kratka koraka iz `catalog.tasks` kao numerisani niz. Na širokom prikazu mogu biti u jednom redu, na uskom jedan ispod drugog. Završi tekstualnim linkom do `#contact`.
5. Ne prikazuj dugmad za kupovinu ili izmišljeni broj porudžbina. Privremena slika ne predstavlja veran prikaz izabrane boje. Ako se ista slika ponavlja, neka promenu jasno pokažu naziv, uzorak i šifra.

### 5. Veštine

Prikaži četiri grupe definisane u tehničkoj specifikaciji. Koristi kratke redove ili `dl` sa naslovom levo i konkretnim veštinama desno. Ispod dodaj rečenicu o upotrebi AI alata i jezicima. Na telefonu stavke prelaze u jednu kolonu.

### 6. Kontakt i kraj stranice

Levo su naslov, kratak poziv, link do GitHub profila i uslovno LinkedIn i direktni email. Desno je forma sa tri jasno označena polja. Na telefonu sve ide u jedan tok. Ne koristi ikonicu kao jedini naziv linka. Greške su ispod polja, status blizu dugmeta, a prostor za status sprečava pomeranje forme. U footeru su ime, tekuća godina i povratak na vrh.

## Promena teme

Poštuj redosled ručni izbor → sistemska tema → svetla tema. Prvu boju primeni pre vidljivog prikaza sadržaja. Dok nema ručnog izbora, reakcija na promenu sistemske teme je dozvoljena. Ako memorija pregledača nije dostupna, tema i dalje radi tokom posete. Dugme u pristupačnom nazivu opisuje sledeću radnju. Fotografije i slike proizvoda ne invertuj i ne menjaj njihove boje u tamnoj temi.
