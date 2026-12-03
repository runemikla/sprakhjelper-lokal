// Endringsloggen som vises på /endringslogg.
//
// Slik legger du til en ny endring:
// 1. Legg en ny oppføring ØVERST i listen (nyeste først).
// 2. Bruk datoen endringen kom ut, på formen 'ÅÅÅÅ-MM-DD'.
// 3. Skriv kort og brukervennlig: hva kan læreren eller eleven gjøre nå?
//    Ikke bruk tekniske PR-titler.
// 4. Hører flere endringer til samme dag, legg dem som flere punkter i samme oppføring.
//
// Se også docs/ENDRINGSLOGG.md.

export type Endringstype = 'nytt' | 'forbedret' | 'rettet'

export interface Endring {
  type: Endringstype
  tekst: string
}

export interface Endringsoppforing {
  dato: string
  tittel?: string
  endringer: Endring[]
}

export const ENDRINGSLOGG: Endringsoppforing[] = [
  {
    dato: '2026-12-03',
    endringer: [
      { type: 'nytt', tekst: 'Admin → Grupper: oversikt over alle grupper, med lærer, kode, antall medlemmer og hvor mange ordlister og snakkeboter som er delt med gruppen. Søk på gruppenavn, kode eller lærer.' },
      { type: 'nytt', tekst: 'Admin → Grupper: åpne en gruppe for å se medlemmene. Administrator kan søke opp personer som har konto og legge dem rett inn i gruppen, uten kode, og fjerne medlemmer igjen.' },
    ],
  },
  {
    dato: '2026-11-28',
    endringer: [
      { type: 'nytt', tekst: 'Snakkebot: administrator kan laste opp ferdige snakkeboter som JSON-filer, mange på én gang. Hver fil blir en ny snakkebot med egen kode. Før opplastingen ser du hvilke filer som er i orden og hva som er feil i de andre. Siden har en eksempelfil som viser formatet.' },
      { type: 'nytt', tekst: 'Snakkebot: «Last ned som JSON» på redigeringssiden lagrer snakkeboten som en fil, som kan brukes som mal eller lastes opp igjen.' },
    ],
  },
  {
    dato: '2026-11-27',
    endringer: [
      { type: 'forbedret', tekst: 'Admin → Instrukser: hvert verktøy har sin egen farge (samme som på verktøykortene), så det er lett å se hvilke instrukser som hører til Skrivehjelp, Grammatikkøving og Lytteøving. Knappene øverst hopper rett til verktøyet.' },
      { type: 'nytt', tekst: 'Admin → Stemmer: skriv inn din egen setning og hør hvordan stemmene sier den. Er feltet tomt, sier stemmen «Hei! Velkommen til Språkhjelp!».' },
      { type: 'nytt', tekst: 'Admin → Stemmer: gi stemmene egne navn. Lærerne ser navnet når de velger stemme i Lytteøving, Lær ord og Snakkebot.' },
      { type: 'nytt', tekst: 'Admin: et merke ved «Admin» i toppmenyen og ved «Brukere» i adminmenyen viser hvor mange nye brukere som har kommet til. Merket forsvinner når du åpner Brukere, og de nye brukerne er merket «Ny» i listen.' },
    ],
  },
  {
    dato: '2026-11-26',
    endringer: [
      { type: 'nytt', tekst: 'Admin har fått sin egen side med meny til venstre. Lenken «Admin» i toppmenyen tar deg dit, og der ligger Forbruk, Brukere, Språkmodell, Instrukser og Stemmer. De gamle adressene sender deg videre.' },
      { type: 'nytt', tekst: 'Admin → Forbruk: hvor mange KI-kall og tokens hvert verktøy bruker, per dag og per modell, med anslått kostnad og en liste over de siste kallene. Bilder, opplesing og tale til tekst telles også. Ingen elevtekst lagres, bare tall.' },
      { type: 'nytt', tekst: 'Admin → Brukere: alle som har konto, med rolle, grupper og når de sist logget inn. Administrator kan gjøre en bruker til elev, lærer eller admin.' },
      { type: 'rettet', tekst: 'En bruker kan ikke lenger endre sin egen rolle. Bare administratorer kan endre roller.' },
      { type: 'nytt', tekst: 'Admin → Brukere: administrator kan slette en bruker. Før du sletter, ser du hva som forsvinner sammen med kontoen (ordlister, grupper, snakkeboter, lytteøvinger). Administratorer og din egen konto kan ikke slettes.' },
      { type: 'forbedret', tekst: 'Admin → Forbruk viser kostnaden i kroner.' },
      { type: 'nytt', tekst: 'Lær ord: «Lag nytt bilde». Når du redigerer en ordliste og trykker på bildeknappen ved et ord, ser du bildet i større format og kan be om et nytt. Bare bildet lages på nytt; setning, oversettelse og lyd blir som før. Det gamle bildet erstattes.' },
      { type: 'nytt', tekst: 'Lær ord: hver lærer kan lage inntil 40 bilder per døgn. Du ser hvor mange du har igjen der innholdet lages. Når grensen er nådd, får ordene lyd, setning og oversettelse som vanlig, og bildene kan lages senere med «Lag det som mangler».' },
      { type: 'nytt', tekst: 'Snakkebot: samlinger. Administrator kan sette sammen flere snakkeboter til én øving, for eksempel «Kundeveiledning» med ulike kunder. Hver snakkebot beholder sin egen instruks og stemme. Eleven ser ett kort, leser hva øvingen går ut på og hva hen skal øve på, og velger hvem hen vil snakke med, eller trykker «Tilfeldig». Samlingen deles med grupper eller med en egen kode, akkurat som en snakkebot.' },
      { type: 'forbedret', tekst: 'Snakkebot: en samtale varer nå i høyst 5 minutter. Tiden som er igjen, står øverst i samtalen. Når tiden er ute, svarer snakkeboten på det siste eleven sa og sier ha det. Er mikrofonen på uten at noe blir sagt i 10 sekunder, stopper samtalen og mikrofonen slås av. Eleven kan da fortsette eller starte en ny samtale.' },
      { type: 'forbedret', tekst: 'Snakkebot: svarene leses opp raskere. Opplesingen starter allerede etter første setning, mens resten av svaret skrives. Under mikrofonen står det bare ett ord om hva som skjer (Lytter, Tenker, Snakker, Din tur).' },
    ],
  },
  {
    dato: '2026-11-25',
    endringer: [
      { type: 'nytt', tekst: 'Stemmer: administrator har fått en ny side under Innstillinger med alle de norske stemmene fra Google (Chirp 3 HD og de andre typene). Du kan filtrere på type og kjønn, høre lydprøven «Hei! Velkommen til Språkhjelp!» og velge hvilke stemmer lærerne kan bruke i Lytteøving, ordlistene i Lær ord og Snakkebot. Innhold som allerede er laget, beholder stemmen sin.' },
    ],
  },
  {
    dato: '2026-11-24',
    endringer: [
      { type: 'nytt', tekst: 'Snakkebot: elevene kan snakke norsk med en KI i stedet for å skrive. Administrator lager snakkeboter med en instruks (for eksempel kafé, legetime eller jobbintervju), velger nivå og stemme, og deler dem med grupper eller med en kode. Lærere ser alle snakkebotene og koden de kan gi elevene. Svaret leses opp automatisk med samme stemmer som i Lytteøving. I automatisk talemodus åpner mikrofonen seg selv, og svaret sendes når eleven tar en pause. I manuell modus trykker eleven for å snakke og for å sende. Under Innstillinger kan eleven velge pause før sending, talehastighet og å skjule meldingene. Samtalen og lydopptaket lagres ikke.' },
      { type: 'forbedret', tekst: 'Personvern: all opplesing (lytteøvinger og ordlister i Lær ord) lages nå hos Google i EU. Teksten som skal leses opp, sendes ikke lenger ut av Europa.' },
      { type: 'forbedret', tekst: 'Grammatikkøving: oppgavene i «Øv på feilene dine» ser nå ut som Skrivehjelp, med «Din setning» øverst, læreren til høyre, og fremdriftslinje og Forrige/Neste nederst. Boksen har fast høyde, så den hopper ikke mellom oppgavene eller når du får svar. Du kan også gå tilbake til forrige oppgave.' },
      { type: 'forbedret', tekst: 'Skrivehjelp: den grafiske visningen av feiltypene i sammendraget er enklere. Den viser bare én fargestolpe med fordelingen av alle feilene (staving, substantiv, verb osv.). Den detaljerte visningen har fått de samme fargene ved hver feiltype, så det er lett å se hvilken gruppe feilen hører til.' },
      { type: 'forbedret', tekst: 'Forsiden er enklere for dem som ikke er logget inn: nederst er det bare én stor «Logg inn»-knapp på midten.' },
      { type: 'forbedret', tekst: 'Menyen øverst har ikke lenger «KI-verktøy». Verktøyene finner du på forsiden. Administratorer har fått en egen fane, Innstillinger, med instrukser og språkmodell.' },
      { type: 'forbedret', tekst: 'På mobil vises ikke lærerbildene i verktøyene lenger, så det blir mer plass til oppgavene.' },
      { type: 'forbedret', tekst: 'Ordrekkefølge er slått av i Grammatikkøving inntil videre.' },
    ],
  },
  {
    dato: '2026-11-23',
    endringer: [
      { type: 'nytt', tekst: 'Språkhjelp kan legges til på hjemskjermen på mobil og nettbrett, og åpnes da som en egen app med eget ikon. På iPhone: trykk Del og «Legg til på Hjem-skjerm». På Android: trykk menyen og «Installer app» eller «Legg til på startskjermen».' },
      { type: 'forbedret', tekst: 'Bunnteksten er enklere: hvit bakgrunn med bare lenkene Personvern og GDPR og Kontakt oss.' },
      { type: 'forbedret', tekst: 'På mobil har alle sidene nå samme smale marg rundt det hvite feltet, så det blir mer plass til innholdet.' },
      { type: 'forbedret', tekst: 'Forsiden viser nå alle fire verktøyene som bildekort, med en kort forklaring under hvert bilde og en knapp for å logge inn. Tilgangssiden har fått logoen til Vestland fylkeskommune.' },
      { type: 'forbedret', tekst: 'Fjordbildet i bakgrunnen følger nå den grafiske profilen til Vestland fylkeskommune: svart/kvitt med lyseblått, uten det blå laget oppå.' },
      { type: 'forbedret', tekst: 'Språkhjelp bruker nå skriften og fargene i den grafiske profilen: Roboto og Roboto Slab, sort i stedet for blått på knapper og lenker, mindre runde hjørner og én profilfarge per verktøy.' },
      { type: 'forbedret', tekst: '«Øv på feilene dine» er flyttet til Grammatikkøving. I sammendraget i Skrivehjelp er det nå en knapp som tar eleven dit med teksten sin. Eleven ser først hva hen skal øve på, og trykker Start for å gå gjennom oppgavene.' },
      { type: 'forbedret', tekst: 'Grammatikkøving har fått samme fjordbakgrunn som de andre sidene.' },
      { type: 'forbedret', tekst: 'Alle verktøyene har fått samme sidetopp: tittel og en kort forklaring over fjorden, og innholdet i et hvitt felt med samme bredde. Knappene ser like ut overalt.' },
      { type: 'rettet', tekst: 'På mobil dekker ikke fotokreditten innholdet lenger, alle fanene under «Om Språkhjelp» får plass, og endringsloggen er lettere å lese.' },
      { type: 'forbedret', tekst: 'Skrivehjelp: sammendraget viser nå en oversikt over feiltypene i teksten, med hvor mange ganger hver feil kommer og ett eksempel fra teksten (feil → riktig). «Hva kan bli bedre» er en kort oppsummering av hva eleven bør øve på, og så kommer feiltypene og stavefeilene. Feiltypene kan vises grafisk (stolper per feiltype og fordeling på verb, ordstilling, staving osv.) eller detaljert med eksempel.' },
    ],
  },
  {
    dato: '2026-11-20',
    endringer: [
      { type: 'nytt', tekst: 'Skrivehjelp: etter sammendraget kan eleven trykke på «Generer øvingsoppgaver». Eleven velger nivå (A1–B2), og Språkhjelp finner feilene i teksten, velger 1–3 feiltyper å øve på og lager øvinger til dem: bygg setningen med ord fra en ordbank, og fyll inn riktig ord. Den første øvingen bruker elevens egen setning.' },
    ],
  },
  {
    dato: '2026-11-09',
    endringer: [
      { type: 'nytt', tekst: 'Ny startside for elever: når en elev logger inn, vises Skrivehjelp, Lytteøving, Lær ord og Grammatikkøving som kort med bilde, sammen med ordlistene fra gruppene eleven er med i. Menyen «KI-verktøy» er borte for elever.' },
      { type: 'forbedret', tekst: 'Siden «Om verktøyene» har fått illustrasjoner av Skrivehjelp, Grammatikkøving, Lytteøving og Lær ord.' },
    ],
  },
  {
    dato: '2026-11-03',
    tittel: 'Om Språkhjelp og bedre ordlister',
    endringer: [
      { type: 'nytt', tekst: 'Ny side «Om Språkhjelp» med lærerveiledning, om verktøyene, læreplaner (kompetansemål for modul 1–4 og nivå A1–B2), personvern og GDPR, og denne endringsloggen.' },
      { type: 'nytt', tekst: 'Ordlister: arabisk (syrisk dialekt) er lagt til som språk.' },
      { type: 'nytt', tekst: 'Ordlister: feltet «Kontekst for bildene» gjør at alle bildene i en liste passer til samme tema. Konteksten velges når listen lages.' },
      { type: 'forbedret', tekst: 'Ordlister og lytteøving: velg mellom fire stemmer (Enceladus, Iapetus, Erinome og Callirrhoe), og hør stemmen før du velger.' },
      { type: 'forbedret', tekst: 'Ordlister: en liste kan ha inntil 20 ord.' },
      { type: 'forbedret', tekst: 'Færre forstyrrelser: beskjedene som spratt opp nederst på skjermen (for eksempel «Analyse fullført!» og «PDF lastet ned!») er fjernet. Feilmeldinger vises fortsatt.' },
    ],
  },
  {
    dato: '2026-11-02',
    tittel: 'Lær ord, ordlister og grupper',
    endringer: [
      { type: 'nytt', tekst: 'Nytt verktøy: Lær ord. Elevene øver på ord med ordliste, «Velg riktig ord», «Lytt og velg», «Hør og skriv», «Match ord og setning» og flashcards.' },
      { type: 'nytt', tekst: 'Lærere kan lage egne ordlister. Bøyning, oversettelse, eksempelsetning, lyd og bilde lages automatisk når listen lagres.' },
      { type: 'nytt', tekst: 'Grupper: lærere lager en gruppe for klassen og gir elevene en tilgangskode. Ordlister deles med gruppene.' },
      { type: 'forbedret', tekst: 'Ordlister er flyttet inn i Lær ord, og de faste temaene er gjort om til vanlige ordlister.' },
      { type: 'forbedret', tekst: 'Lær ord: større bilder på flashcards, og hele ordlisteboksen kan klikkes og viser et lite bilde.' },
      { type: 'forbedret', tekst: 'Skrivehjelp: setningsfeltet har plass til flere linjer, og visningen er mer kompakt på mobil.' },
      { type: 'rettet', tekst: 'iPhone zoomer ikke lenger inn når du trykker i et tekstfelt.' },
      { type: 'rettet', tekst: 'Lyden i ordlistene spilles nå med riktig stemme, ikke nettleserens egen stemme.' },
    ],
  },
  {
    dato: '2026-10-30',
    endringer: [
      { type: 'forbedret', tekst: 'Skrivehjelp: fanfaren som spilte ved riktig setning er fjernet.' },
      { type: 'rettet', tekst: 'Lytteøving: opplesingen er mer stabil.' },
    ],
  },
  {
    dato: '2026-10-28',
    endringer: [
      { type: 'forbedret', tekst: 'Lytteøving: ny og mer naturlig norsk stemme, og mulighet for saktere opplesing.' },
      { type: 'nytt', tekst: 'Admin: språkmodellen bak KI-verktøyene kan byttes fra admin-siden.' },
    ],
  },
  {
    dato: '2026-10-27',
    endringer: [
      { type: 'nytt', tekst: 'Admin: instruksene til KI-en kan leses, endres og rulles tilbake til tidligere versjoner.' },
    ],
  },
  {
    dato: '2026-09-10',
    endringer: [
      { type: 'nytt', tekst: 'Lytteøving: læreren kan velge påstander (sant eller usant) i stedet for åpne spørsmål.' },
    ],
  },
  {
    dato: '2026-09-09',
    endringer: [
      { type: 'nytt', tekst: 'Lytteøving: en øving kan ha inntil tre oppgaver, hver med egen lyd og egne spørsmål.' },
    ],
  },
  {
    dato: '2026-09-08',
    endringer: [{ type: 'forbedret', tekst: 'Flere morsmål å velge mellom.' }],
  },
  {
    dato: '2026-08-24',
    tittel: 'Lytteøving',
    endringer: [
      { type: 'nytt', tekst: 'Nytt verktøy: Lytteøving. Læreren lager en øving og får en kort kode. Elevene hører teksten, svarer på spørsmål og får tilbakemelding.' },
      { type: 'forbedret', tekst: 'Ny og bedre språkmodell gir mer presise tilbakemeldinger.' },
    ],
  },
  {
    dato: '2026-06-15',
    tittel: 'Grammatikkøving',
    endringer: [
      { type: 'nytt', tekst: 'Nytt verktøy: Grammatikkøving med ordrekkefølge. Dra ordene i riktig rekkefølge på flere nivåer.' },
      { type: 'forbedret', tekst: 'Setningene i ordrekkefølge varierer mer, så eleven får færre gjentakelser.' },
    ],
  },
  {
    dato: '2026-04-14',
    endringer: [
      { type: 'nytt', tekst: 'Tilgang til appen med skolekode.' },
      { type: 'forbedret', tekst: 'Skrivehjelp: grense på 1000 tegn per tekst.' },
      { type: 'forbedret', tekst: 'Nye bilder og oppdatert informasjon om prosjektet.' },
    ],
  },
  {
    dato: '2026-01-15',
    endringer: [{ type: 'forbedret', tekst: 'Skrivehjelp kan brukes uten å logge inn.' }],
  },
  {
    dato: '2026-01-13',
    endringer: [{ type: 'forbedret', tekst: 'Sikkerhetsgjennomgang av appen.' }],
  },
  {
    dato: '2026-01-07',
    endringer: [
      { type: 'forbedret', tekst: 'Skrivehjelp: bedre instruks til KI-en og flere språk.' },
      { type: 'forbedret', tekst: 'Justert design.' },
    ],
  },
  {
    dato: '2025-11-25',
    endringer: [
      { type: 'forbedret', tekst: 'Ny personvernerklæring, kontaktinformasjon og Om-side.' },
    ],
  },
  {
    dato: '2025-11-24',
    endringer: [
      { type: 'nytt', tekst: 'Ny forside.' },
      { type: 'forbedret', tekst: 'Skrivehjelp: bedre tilbakemeldinger og retting.' },
    ],
  },
  {
    dato: '2025-11-21',
    endringer: [
      { type: 'nytt', tekst: 'Skrivehjelp: sammendrag med analyse av teksten og bilder til tilbakemeldingene.' },
    ],
  },
  {
    dato: '2025-11-12',
    endringer: [{ type: 'forbedret', tekst: 'Skrivehjelp: bedre instruks til KI-en og små designendringer.' }],
  },
  {
    dato: '2025-11-03',
    endringer: [
      { type: 'nytt', tekst: 'Skrivehjelp deler teksten opp i setninger og gir tilbakemelding på hver setning.' },
    ],
  },
  {
    dato: '2025-11-01',
    tittel: 'Første versjon',
    endringer: [{ type: 'nytt', tekst: 'Første versjon av Språkhjelp med Skrivehjelp.' }],
  },
]
