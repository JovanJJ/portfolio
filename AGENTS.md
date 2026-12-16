# Pravila za implementaciju portfolija Jovana Jovanovića

## Cilj

Napravi brz, uredan i pristupačan portfolio u Next.js-u za međunarodne i domaće poslodavce. Za desetak sekundi posetilac treba da sazna ko je Jovan, šta radi, kako održava prodavnicu i gde može da ga kontaktira. Omogući tehničkom sagovorniku da vidi rad na aplikacijama, bazama i integracijama. Vlasniku prodavnice pokaži kako Jovan povezuje temu, podatke o proizvodima i iskustvo kupca.

## Redosled čitanja

1. [Plan i kriterijumi po fazama](docs/portfolio/IMPLEMENTATION_PLAN.md) određuju tok rada.
2. [Engleski tekstovi](docs/portfolio/COPY_EN.md) su izvor za javni sadržaj. [Srpski tekstovi](docs/portfolio/COPY_SR.md) su pripremljena alternativa, bez obaveze dodavanja birača jezika.
3. [Dizajn i ponašanje](docs/portfolio/DESIGN.md) određuju izgled, raspored, pristupačnost i mobilni prikaz.
4. [Tehnička specifikacija](docs/portfolio/TECHNICAL_SPEC.md) određuje strukturu, rad sa slikama, varijante i slanje poruka.
5. [Završne provere](docs/portfolio/QA_CHECKLIST.md) koristi tokom rada i pred predaju.

Korisnikove najnovije smernice imaju prednost nad ovim projektnim odlukama. Pre izmena proveri postojeće instrukcije i verzije u ciljnom repozitorijumu. `AGENT.md` je kratka polazna poruka. Ovaj fajl je glavni skup pravila i ne treba praviti kopije pravila u komponentama.

## Obavezno

- Koristi Next.js App Router, TypeScript i Tailwind CSS. Zadrži upotrebljive biblioteke i postojeći menadžer paketa. Koristi semantički HTML i serverske komponente gde je moguće.
- Napravi jednu dobro uređenu stranicu. Redosled je navigacija, uvod uz portret, radovi, praktične veštine, kontakt i mali footer.
- Očuvaj redosled radova u podacima, HTML-u i na mobilnom prikazu. **HVAC SaaS → Velika Morava Online → Local Restaurant → Single Product Website → Soundproof Creations → Monitor Invoice.**
- Prva dva projekta dobijaju najviše prostora. Unutar drugog projekta ugradi funkcionalan primer održavanja kataloga. Direktan link do njega mora biti vidljiv već u uvodu.
- Na projektima za učenje istakni šta je napravljeno i šta je Jovan uvežbao. Navedi da su lični projekti. Stripe prikaži kao vežbu integracije, a Monitor Invoice kao vežbu povezivanja frontenda i backenda.
- Više od dve godine se odnosi na ukupno iskustvo u web razvoju. Ne pretpostavljaj isti staž za svaku tehnologiju. Ne dodaj izmišljene klijente, prodajne rezultate, posete, sertifikate, procente znanja, poslodavce ni izjave korisnika. Ne koristi naziv senior.
- Za HVAC opisuj samo potvrđene tokove. Planirane pakete, pozivnice, Google Maps i druge ideje nemoj predstavljati kao gotove funkcije. Za Veliku Moravu ne tvrdi da je prodavnica javno pokrenuta ili da obrađuje stvarne porudžbine bez potvrde.
- Sve privremene fotografije i prikaze projekata uzmi iz `<project-root>/images/`. Nemoj preuzimati spoljne slike, generisati fotografije ili objavljivati druge datoteke iz repozitorijuma. Ako slike nedostaju, ostavi dimenzionisan prazan okvir i dovrši ostalo.
- Podrži svetlu i tamnu temu, tastaturu i mobilni prikaz. Kontakt forma mora imati stvarno serversko slanje i istinita stanja uspeha i greške. GitHub koristi iz specifikacije. Prikaži LinkedIn i javni email samo ako su potvrđeni.
- Drži sadržaj, slike, kontakt konfiguraciju i primer kataloga odvojeno od prikaza. Portfolio ne zahteva bazu, autentifikaciju, pravi checkout, novi WordPress, korisničke naloge ili CMS. Te tehnologije pripadaju prikazanim projektima.

## Tok rada

- Pregledaj repozitorijum i evidentiraj početne greške. Ne briši postojeće slike, sadržaj, lokalne izmene ni zaključane verzije paketa radi lakšeg pokretanja.
- Radi samostalno po fazama. Ako neki podatak nedostaje, koristi predviđeno rezervno ponašanje i nastavi sa drugim delovima. Podatke za slanje pošte nemoj izmišljati.
- Ne instaliraj težak UI sistem, animacione biblioteke ili bazu radi male interakcije. Sve uvedene zavisnosti moraju imati jasnu ulogu.
- Proveri promene posle svake faze. Na kraju predaj ažuriran README ciljnog projekta, rezultate testova, preostale ručne provere i kratak spisak konfiguracije za objavu. Bez javnog objavljivanja ili slanja pravog mejla na svoju inicijativu.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
