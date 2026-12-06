# AGENTS.md

Instruktioner för AI-agenter som arbetar i det här repot (Claude och andra). Människor börjar i [README.md](README.md).

## Börja här, varje gång

1. Läs [PLAN.md](PLAN.md). Den listar alla initiativ, deras status och nästa steg, och länkar till en delplan per initiativ i [plans/](plans/).
2. Läs delplanen för det initiativ du ska arbeta med. Där står mål, beslut som redan är fattade, vad som återstår och öppna frågor.
3. Gör arbetet.
4. Innan du avslutar: bocka av i delplanen, skriv en daterad rad i delplanens **Logg**, och uppdatera status och nästa steg för initiativet i PLAN.md. **Uppdatera README.md i samma PR** när något den beskriver har ändrats: kommandon, mappar, workflows, adresser, rättigheter eller *Läget just nu*. Ändras PLAN.md ska läget i README ha minst samma datum. `npm run check:readme` stoppar PR:en annars.
5. **Skriv en rapport** för arbetspasset i `rapporter/ÅÅÅÅ-MM-DD-kort-namn.md` utifrån [rapporter/_mall.md](rapporter/_mall.md). Lägg den överst under **Rapporter** i PLAN.md och committa den med resten av arbetet. Rapporten är den återkoppling Alf sparar. Sammanfattningen i chatten ska säga samma sak, inte något annat.
6. Nytt initiativ? Kopiera [plans/_mall.md](plans/_mall.md) till `plans/NN-namn.md` och lägg till en rad i PLAN.md. Fråga Alf först om initiativet inte redan är beslutat.

Rapport eller logg? Delplanens **Logg** är en rad per händelse i ett initiativ. Rapporten beskriver ett helt arbetspass över alla initiativ: vad som gjordes, vad som beslutades, vad som kontrollerades och vad som väntar på vem. Små pass, till exempel en enskild textändring från Trello, behöver ingen rapport. Där räcker kommentaren på kortet och PR:en.

Ett beslut som ändrar något i en delplans **Beslut** ska stämmas av med Alf innan det genomförs.

## Projektet i korthet

QR-skyltar på Ärteråsens fäbod (Ore, Rättviks kommun). Varje skylt leder till en kort text om platsen på åtta språk: svenska, engelska, tyska, nederländska, norska, danska, franska och förenklad kinesiska. Texterna skrivs av lågtekniska volontärer i Ärteråsens Kulturförening. De skriver texten och bifogar foton på ett kort på en Trello-tavla, där arbetet också följs. Agenten gör sidor av materialet, översätter, lägger upp förhandsvisningar och publicerar när föreningen har godkänt.

- Publik sajt: `https://info.arterasen.se/` (Cloudflare Pages-projektet `arterasen-info`, bygger `main` med `npm run build:cf`)
- Utkast: `https://utkast.arterasen.se/` (Pages-projektet `arterasen-utkast`, bygger `main` med `npm run build:preview`, utkast synliga, `noindex`). Det är granskningsversionen som `intern.granskningUrl` pekar på.
- Förhandsvisningar: `arterasen-info` bygger varje annan gren som förhandsvisning, `https://<gren>.arterasen-info.pages.dev/`
- Interna sidor för volontärerna: `/intern/`, genereras från [docs/intern/](docs/intern/)
- Repo-ägare och utvecklare: Alf Cronmalm (AlfCro)

## Kommandon

```sh
npm ci                     # installera
npm run dev                # förhandsvisning på http://localhost:8080 (utkast syns)
npm run check              # validera allt innehåll, måste vara grönt
npm run check:readme       # README nämner alla kommandon, mappar och workflows, länkarna fungerar, läget inte äldre än PLAN.md
npm run build              # produktion: bara platser med status klar på alla språk
npm run build:preview      # som utkast.arterasen.se: utkast och banner syns
npm run ny -- <slug> "<Titel>"   # ny plats från mallen
npm run bild -- <fil> <slug> [namn]   # krymp foto och ta bort GPS och annan metadata, namn t.ex. bild-2
npm run verify -- --out=<mapp>   # webbläsartest: skärmdumpar, skyltar som PDF, QR-avkodning, offline
node tools/artifact-preview.mjs dist <mapp>   # gör dist/ publicerbar som claude.ai-artifact (efter build:preview)
npm run hamta              # hämta filerna i material/hamta.json (körs på GitHub, se nedan)
```

Kör `npm run verify` efter varje ändring i `src/` och titta på skärmdumparna med Read. Skriptet avslutas med fel om något brister.

## Struktur

| Sökväg | Innehåll |
| --- | --- |
| `content/platser/<slug>/<språk>.md` | En plats på alla språk i `site.config.json` (`sv`, `en`, `de`, `nl`, `no`, `da`, `fr`, `zh`). `sv.md` är huvudfilen med nummer, bild och källor. |
| `content/start/` | Startsidans text per språk |
| `content/_mall/` | Mall som `npm run ny` kopierar |
| `content/tryckta-skyltar.json` | Skyltar som sitter uppe. Raderna tas aldrig bort. |
| `content/karta/` | Kartutkastet: `bas.svg` (omritad efter Bägerfeldts skrift 66 s. 51) och `lagen.json` med platsernas lägen i bildpunkter under `lagen`, och annat på kartan (parkering, servering) under `etiketter`. `"exempel": true` betyder påhittade lägen. Föreningen pekar ut lägen på `/intern/karta/peka/` som rader på Trello, se *Lägen på kartan* i [docs/arbetsflode.md](docs/arbetsflode.md) och [plans/05-skyltar.md](plans/05-skyltar.md). |
| `docs/intern/` | Interna sidor för volontärerna, Markdown på enkel svenska |
| `docs/arbetsflode.md` | Agentens rutin för Trello-korten |
| `docs/fakta.md` | Insamlade fakta om fäboden med källor, obekräftade uppgifter och motsägelser |
| `docs/kallor.md` | Var det finns mer: skrifter, arkiv, webbplatser, och vad som inte är genomsökt |
| `docs/bilder.md` | Bilder av fäboden på nätet med fotograf och licens |
| `docs/underlag/` | Underlag till föreningen som Alf har bett ska ligga i repot, som självständiga HTML-filer. Ingen nutida privatperson nämns. |
| `material/` | Kopior av fria bilder och skrifter, listade i `material/hamta.json`. Syns på GitHub. Bilder därifrån når sajten bara via `npm run bild` till `content/`. |
| `LICENSE`, `LICENSER.md` | MIT för koden, CC BY 4.0 för texterna, undantagen |
| `docs/kortmall.md` | Texten på mallkortet på Trello som volontärerna kopierar |
| `tools/verify.mjs` | Webbläsartest av den byggda sajten |
| `tools/artifact-preview.mjs` | Kopia av den byggda sajten som går att publicera som artifact |
| `tools/check-readme.mjs` | Kontrollen att README.md hänger med (`npm run check:readme`) |
| `tools/karta-vektorisera.py` | Engångsskript som ritade om kartunderlaget till `content/karta/bas.svg`. Kräver Python med numpy, opencv och Pillow. Inte en del av bygget. |
| `README.md` | Ingången för människor, med *Läget just nu*. Hålls uppdaterad i varje PR som ändrar något den beskriver. |
| `src/` | Byggskript, mallar, stil. Inga ramverk. |
| `plans/` | Delplaner per initiativ |
| `rapporter/` | En rapport per arbetspass, nyast länkad från PLAN.md |
| `site.config.json` | Adress, språk, länken till Trello-tavlan |

## Regler

### Innehåll

- **Hitta aldrig på fakta.** Varje uppgift ska komma från volontärens Trello-kort eller från en källa som står i `kallor`. Är något oklart: ställ frågan på Trello-kortet och lämna uppgiften utanför tills den är besvarad.
- **Fritt material väntar inte.** Bilder och uppgifter med fri licens (CC BY, CC BY-SA, CC0, public domain) eller med upphovspersonens egna fria villkor används i utkasten direkt, med källan angiven. Vänta inte på svar om tillstånd för sådant (beslut av Alf 2026-10-18). Kontakta upphovspersonen parallellt: en privatperson ska ha fått veta och inte ha sagt nej innan platsen sätts till `klar`. Lars Bägerfeldt har godkänt att föreningen använder alla hans bilder och skrifter (2026-10-19). Ett museum med CC-licens behöver inte tillfrågas.
- **Motsägelser väntar.** Uppgifter där källorna säger olika saker (se *Motsägelser* i `docs/fakta.md`) är ingen tillståndsfråga och lämnas utanför eller skrivs försiktigt tills föreningen har svarat.
- **Status `klar` sätts bara efter godkännande:** kortet ligger i *Godkänt* och flyttades dit av någon annan än den som skrev texten. Se [docs/arbetsflode.md](docs/arbetsflode.md).
- **Adressen (slug) är permanent** när skylten satts upp. Byter en plats namn: lägg till `flyttad_till` i `content/tryckta-skyltar.json`, ta aldrig bort en rad.
- **Privatpersoner** nämns inte utan samtycke. Husen ägs av enskilda.
- **Bilder** används när vi vet vem som tog dem och har rätt att använda dem: volontärens Trello-kort säger att föreningen får använda bilden, eller bilden har en fri licens. Ange `fotograf`, och för fri licens också `bildlicens` och `bildkalla` i `sv.md` (`npm run check` känner igen licenserna i `FREE_LICENSES` i `src/content.mjs`). Kör alltid `npm run bild`. Upp till fyra extra bilder per plats står under `fler_bilder` i `sv.md` med samma fält, och med `bild` och `bildtext` i övriga språk; de visas under *Fler bilder* efter texten. En nutida bild där en person kan kännas igen kräver personens samtycke, oavsett licens. Att beskära bort personen räcker när ingen annan i bilden kan kännas igen.
- **Längd:** ingress högst 160 tecken, brödtext 80–200 ord. Skriv för någon som står framför platsen.
- **Källor syns för alla** på sidan sedan 2026-10-20 (Alf). Länken till Trello-kortet visas bara i förhandsvisningen. Skriv därför aldrig en privatperson som källa utan att hen vill stå med.
- **Kartans lägen är inte fakta** förrän föreningen har pekat ut dem. Skriv dem i `content/karta/lagen.json`, inte i `sv.md`, och låt `"exempel"` vara `true` tills alla är utpekade. Föreningen skickar dem som rader, `320.144 nr 3 Ristningarna`, där 320 är x och 144 är y i bildpunkter på `bas.svg`.
- **Hänvisa till en annan plats med länk**, `[Ristningarna](../ristningarna/)`, aldrig med nummer. Numren ändras, och omnumrering kräver inget godkännande (Alf 2026-10-20). Se [docs/arbetsflode.md](docs/arbetsflode.md).
- **Översättningar** har samma fakta i samma ordning som `sv.md`, på naturlig engelska, tyska, nederländska, norska (bokmål), danska, franska och förenklad kinesiska. Använd ordlistan nedan. Föreningen behöver inte korrläsa översättningarna (beslut av Alf 2026-12-06): det är den svenska texten som godkänns.

### Ordlista

| Svenska | Engelska (`en`) | Tyska (`de`) | Nederländska (`nl`) | Norska (`no`) | Danska (`da`) | Franska (`fr`) | Kinesiska (`zh`) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fäbod | summer farm | Sommeralm, Alm | zomerboerderij | seter | sæter | alpage | 夏季牧场 |
| vall | meadow | Almwiese, Weide | weide | setervoll | sætereng, eng | prairie | 牧场草地 |
| eldhus | fire house | Feuerhaus | vuurhuis | ildhus | ildhus | maison du feu | 火屋 |
| fäbodkulla | dairymaid | Sennerin | melkmeid (fäbodkulla) | budeie | sæterpige | bergère (fäbodkulla) | 牧场女工（fäbodkulla） |
| messmör | messmör, a sweet whey butter | Messmör, eine süßliche Molkenbutter | messmör, een zoetige weiboter | prim (messmör) | messmör, en sødlig valdesmør | messmör, un beurre de lactosérum sucré | 乳清黄油（messmör） |
| mjölkstuga / mjölkbod | milk house | Milchhütte | melkschuur | melkebod | mælkebod | laiterie | 贮奶屋 |
| bomärke | farm mark | Hausmarke | huismerk | bumerke | bomærke | marque de ferme | 家徽记号（bomärke） |
| ristning | carving | Ritzung | inkerving | innskrift / rissing | indskæring | gravure | 刻痕 / 木刻 |
| fjällko | Swedish mountain cattle (fjällko) | Fjällrind | Zweedse bergkoe (fjällko) | svensk fjellku (fjällko) | svensk fjeldko (fjällko) | vache des montagnes suédoise (fjällko) | 瑞典山地牛（fjällko） |
| plats (på skylt) | stop | Station | plek | sted | sted | étape | 站点 |
| Ärteråsens Kulturförening | översätts inte | wird nicht übersetzt | niet vertalen | oversettes ikke | oversættes ikke | ne pas traduire | 不翻译 |

### Kod

- Vanlig Node utan ramverk och med få beroenden. Sidorna ska fungera utan JavaScript och vara lätta, täckningen på fäboden kan vara svag.
- Relativa länkar överallt utom i `404.html`, så att `dist/` fungerar på vilken värd som helst och direkt från disk.
- Designbeslut (typsnitt, färger, skyltens mått) finns i [plans/01-sajt.md](plans/01-sajt.md). Ändra dem inte i förbigående.
- Kör `npm run check`, `npm run check:readme` och `npm run build` innan du pushar. Titta på ändrade sidor i mobilbredd (390 px).

### Git och publicering

- Grenar: `innehall/<slug>` för ny eller ändrad text, `publicera/<slug>` för statusändring efter godkännande, `skylt/<slug>` för tryckta skyltar, `claude/<kort-beskrivning>` för kod och dokumentation.
- Agenten får själv merga PR:er som **bara** ändrar filer under `content/`, när kontrollen `check` är grön.
- Alla andra ändringar (src/, docs/, plans/, .github/, site.config.json, package.json) går som PR som Alf granskar och mergar.
- Skriv aldrig om historiken på `main` och forcera aldrig push dit.
- **En merge till `main` publicerar.** Cloudflare bygger då både `info.arterasen.se` och `utkast.arterasen.se`. Ingen nyckel eller `wrangler` behövs, och ingen ska läggas i repot.

### Kommunikation

- Volontärerna läser `/intern/` och Trello, inte GitHub. Skriv enkel svenska utan tekniska ord.
- Ändras arbetssättet: uppdatera sidorna i `docs/intern/` och lägg en daterad punkt överst i `docs/intern/90-nytt.md`.
- Lösenord, telefonnummer och mejladresser hör inte hemma i repot eller på `/intern/`. Sidan är olistad men publik.

### Repot är publikt

Sedan 2026-10-18 kan vem som helst läsa allt i repot, även utkast, planer, rapporter och historiken. Det som en gång har pushats ska räknas som publicerat, även om det tas bort senare.

- Skriv om personer som om texten stod på föreningens anslagstavla. Namnge privatpersoner bara när de själva har gått ut med det eller har sagt ja. Skriv "en privatperson" eller rollen hellre än namnet när namnet inte behövs.
- Underlag och brev till enskilda personer läggs inte i repot. Se *Beslutsunderlag* nedan.
- Lägg bara filer i `material/` som får spridas vidare, inte bara användas. Se [material/LASMIG.md](material/LASMIG.md).
- **Licenser** (Alf 2026-10-18): MIT för koden ([LICENSE](LICENSE)) och CC BY 4.0 för texterna, med undantag för bilder och `material/`. Se [LICENSER.md](LICENSER.md). Lägg inte in något i repot som inte får spridas under de villkoren, och ange egna villkor när en fil har det.
- **Det privata repot `AlfCro/arterasen-config`** nämns i README. Dess innehåll stannar där.

### Datum och språk

- Prata med Alf på svenska. Han är fullstackutvecklare och vill ha raka, tekniska svar.
- Datum skrivs ÅÅÅÅ-MM-DD och tid med 24-timmarsklocka (sv-SE), tidszon Europe/Stockholm.
- Dokumentation och innehåll på svenska. Kod, kodkommentarer och commit-meddelanden på engelska.

## Miljön i Claude-sessioner

Saker som var kända 2026-10-17 och 2026-10-18 och som inte syns förrän man stöter på dem.

- **Repot måste kopplas i varje ny session.** Sessionen når bara de repon som är kopplade. Be om `AlfCro/arterasen` om det inte redan finns. Verktyget `register_repo_root` fanns inte 2026-10-19, så läs AGENTS.md själv efter kloningen.
- **Nya repon kan inte skapas** härifrån. Alf skapar dem på github.com.
- **Drift- och kontouppgifter** (DNS-zonen, Cloudflare-inställningar, vem som har inloggning var) dokumenteras i det privata repot `AlfCro/arterasen-config`, inte här. Be Alf koppla det när arbetet kräver det, och kopiera inget därifrån hit utan att han säger till.
- **GitHub GraphQL är spärrat.** `gh pr create` och `gh pr view` fungerar inte. Använd REST:
  ```sh
  gh api repos/AlfCro/arterasen/pulls -X POST -f title="…" -f head="<gren>" -f base=main -F body=@pr-body.md
  gh api repos/AlfCro/arterasen/commits/<sha>/check-runs --jq '.check_runs[] | .name + ": " + (.conclusion // .status)'
  gh api repos/AlfCro/arterasen/pulls/<nr>/merge -X PUT -f merge_method=squash
  ```
- **Grenar kan inte tas bort** härifrån. GitHubs API ger 403 och `git push --delete` avvisas av proxyn (2026-10-18). Be Alf ta bort dem på github.com.
- **Öppna PR:er mot `main`, inte mot en annan PR:s gren.** När PR #5 mergades och dess gren togs bort stängde GitHub PR #6, som hade den grenen som bas, i stället för att byta bas (2026-10-18). Hör två ändringar ihop: lägg dem på samma gren, eller vänta tills den första är mergad.
- **Cloudflare når du inte.** Det finns ingen API-nyckel, och ingen ska läggas i repot. Ändringar i Cloudflares dashboard gör Alf, ofta från mobilen med skärmdumpar till Claude. Projekt, DNS och inställningar står i `AlfCro/arterasen-config`.
- **Publiceringen syns som kontroller på commiten.** Varje push bygger i båda Pages-projekten, och resultatet syns som kontrollerna `Cloudflare Pages: arterasen-info` och `Cloudflare Pages: arterasen-utkast`, med samma kommando som ovan. Adresserna till förhandsvisningarna:
  ```sh
  gh api repos/AlfCro/arterasen/commits/<sha>/check-runs --jq '.check_runs[] | select(.name|startswith("Cloudflare")) | .output.summary' | grep -oE 'https://[a-z0-9.-]+\.pages\.dev' | sort -u
  ```
  En gren får adressen `https://<gren där / blir ->.arterasen-info.pages.dev/`, till exempel `claude-pages-info-utkast` för `claude/pages-info-utkast`. Cloudflare skriver också en kommentar per projekt på varje PR.
- **Efter en ny klon kan lokala `main` vara gammal** om sessionen klonade en annan gren först. Kör `git fetch origin main && git checkout -B main origin/main` innan du bygger från `main`.
- **Klonen är grund och har bara en gren.** Efter push av en ny gren saknas spårningsreferensen, och en stopp-kontroll kan då klaga på opushade commits trots att de finns på GitHub. Lös det med:
  ```sh
  git config --add remote.origin.fetch '+refs/heads/<gren>:refs/remotes/origin/<gren>'
  git fetch origin <gren> && git branch -u origin/<gren>
  ```
- **Hämta `main` innan push** (`git fetch origin main && git rebase origin/main`), annars kan push från en gammal grund klon avvisas.
- **Chromium** finns under `$PLAYWRIGHT_BROWSERS_PATH`. `npm run verify` hittar den själv. Kör aldrig `playwright install`.
- **Kopplingar:** Trello är den enda koppling arbetsflödet behöver (Alf 2026-10-20). Den är kopplad via Alfs Trello-konto sedan 2026-10-20; verktygen heter `mcp__Trello__*` och laddas med ToolSearch (`trello`). Tavlan är [QR-skyltar](https://trello.com/b/yhacWi40/qr-skyltar); listornas id fås med `trelloReadList` och `list_by_board`. Kopplingen kan läsa tavlor, listor, kort, kommentarer och bilagornas metadata, skapa och byta namn på listor, skapa, ändra, flytta och arkivera kort och skriva kommentarer. Den kan inte ändra arbetsytor, tavlors synlighet, stänga tavlor eller hämta bilagornas filer. Saknas verktygen: kontrollera med ListConnectors, och föreslå kopplingen med SearchMcpRegistry och SuggestConnectors.
- **Trello från skalet:** `trello.com` och `api.trello.com` stoppas av proxyn med 403 (policy, 2026-10-20). Försök inte ta dig runt det, och en ny session ändrar det inte. Hur foton ska komma från korten till repot står i [plans/03-innehallsflode.md](plans/03-innehallsflode.md). Atlassian-kopplingen hör inte till föreningen och används inte här.
- **DNS-uppslag** fungerar inte från skalet (ingen `dig`, ingen namnupplösning). Använd WebFetch mot `https://dns.google/resolve?name=<domän>&type=<NS|A|MX|CNAME|SOA>`. 2026-10-19 svarade vissa uppslag från den gamla zonen hos `jean`/`lloyd` och andra från Alfs zon: se vilken namnserver som står först i SOA-svaret (`jean` gammal, `betty` Alfs). Efter tre, fyra uppslag i rad kan proxyn svara 429 och spärra fler försök i passet (2026-10-18), så välj uppslagen med omsorg.
- **Se sajten:** `https://utkast.arterasen.se/` visar `main` med utkast, och en gren syns på sin förhandsvisning (se ovan). Utan nät eller före en push går det att publicera bygget som artifact: `npm run build:preview`, sedan `node tools/artifact-preview.mjs dist <mapp i scratchpad>`. Skriptet skriver ut `files`-kartan. Publicera `<mapp>/index.html` med Artifact-verktyget, `root` satt till mappen och `files` från skriptet. Senaste versionen: se rapporten i PLAN.md. En artifact från en tidigare session uppdateras genom att dess URL skickas som `url`.
- **Beslutsunderlag** som Alf ska läsa eller dela skrivs som Claude Docs-dokument, eller som en självständig HTML-fil (allt inbäddat, inga externa resurser) som skickas till Alf med SendUserFile när han vill ha en fil att skicka vidare. Som filer i repot bara när Alf ber om det, och då i `docs/underlag/` utan nutida privatpersoner, eftersom repot är publikt (Alf 2026-10-19, första filen `docs/underlag/2026-10-19-fler-skyltar.html`). Länka eller nämn dem från delplanen och rapporten, och skriv frågorna i rapporten så att nästa session vet vad som frågats.
- **GitHub-inställningar** går inte att läsa eller ändra härifrån: branch protection och rulesets ger 403, och Actions-inställningarna spärras av proxyn. Be Alf göra dem på github.com. Repots synlighet och övriga metadata går att läsa med `gh api repos/AlfCro/arterasen`.
- **Nätet från skalet** går via en proxy med vitlista. npm fungerar. Webbsidor läses med WebFetch, inte curl.
- **Filer från webben** (bilder, PDF:er) kan inte laddas ner härifrån. Lägg dem i `material/hamta.json` och pusha till en gren: workflowen `hamta-material` hämtar dem och committar till grenen. Resultatet står i `material/hamta-status.json`. Se [material/LASMIG.md](material/LASMIG.md).
- **WebFetch** når bara adresser som har synts i samtalet (sökresultat eller från Alf), uppgraderar http till https och klarar därför inte sajter som bara har http (fnf.nu, taxelson.se:s objektsidor). Långa PDF:er läses bara delvis. Facebook kräver inloggning och går bara att läsa om chatten är kopplad till Alfs dator.
- **WebFetch och våra egna sajter:** `robots.txt` släpper in `Claude-User`, så WebFetch kan läsa `utkast.arterasen.se`, `/intern/` och förhandsvisningarna. Verktyget sparar dock `robots.txt` per värdnamn i mer än 30 minuter (2026-10-18). Efter en ändring i `robots.txt` kan en adress som redan besökts ge `ROBOTS_DISALLOWED` trots att filen live är rätt. Läs då samma bygge på en adress verktyget inte har besökt, till exempel deploy-adressen `https://<hash>.arterasen-info.pages.dev/` ur kontrollen på commiten, eller be Alf öppna `/robots.txt` i telefonen. Ett nytt försök direkt efter ett misslyckat stoppas också av verktyget.
- **Skrifterna i `material/skrifter/`** läses hela med `pdftotext -layout <fil> <ut.txt>` (fanns i sessionen 2026-10-19), inte med WebFetch. Sidans tryckta nummer står som ett ensamt tal sist på varje sida i textfilen, så en uppgifts sida är nästa sådant tal efter den. Bilderna i dem tas fram med `pdfimages -list` och `pdfimages -j -f <sida> -l <sida> <fil> <prefix>`, och läggs in med `npm run bild` som vanligt.
- **Underlag som bara skickades som fil** finns inte i repot, men i tidigare chattar. Underlaget med 32 frågor från 2026-10-18, som ordföranden svarade på, hittas med sökning i tidigare chattar (`conversation_search`, till exempel "Vårt förslag fäbodens ålder") i chatten *Ärteråsen repo uppdatering* (2026-10-19).
- **Personuppgifter i svar från föreningen:** svaren kan innehålla personnummer, lösenord och namn. Inget av det förs in i repot. Skriv rollen (ordföranden, en firmatecknare, fyra personer som bor nära) i stället för namnet.
- **Leta inte igen** efter sådant som redan finns i `docs/fakta.md`, `docs/kallor.md` och `docs/bilder.md`. Där står också vad som inte gick att nå.
- **DigitaltMuseums API** går att läsa med WebFetch: `https://api.dimu.org/api/solr/select?q=<sökord>&wt=json&rows=100&api.key=demo`, med `start=` för fler sidor och `fl=` för fälten. `artifact.uniqueId` ger sidan `https://digitaltmuseum.se/<uniqueId>` och `artifact.defaultMediaIdentifier` bilden `https://ems.dimu.org/image/<id>?dimension=2000x2000&mediatype=image/jpg` (2026-10-19). Själva bilderna hämtas med `hamta-material`.
