import { DiptychSection } from "@/components/diptych-section";
import { Reveal } from "@/components/reveal";

const PHONE = "+385 98 336 050";
const PHONE_TEL = "+38598336050";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Konoba+Dra%C5%BEi+Grgurev+Ton%C4%8Da+2+Vodice";

const IMG = {
  cove: "https://images.unsplash.com/photo-1780855781143-e44e6b0b01db?auto=format&fit=crop&w=1400&q=80",
  interior: "https://images.unsplash.com/photo-1636405189493-181ecf851006?auto=format&fit=crop&w=1400&q=80",
  grill: "https://images.unsplash.com/photo-1616252980327-ec70572e5df9?auto=format&fit=crop&w=1400&q=80",
  marina: "https://images.unsplash.com/photo-1780856036788-6223dc07cda0?auto=format&fit=crop&w=1400&q=80",
  terrace: "https://images.unsplash.com/photo-1703793578040-07e1778b6b2c?auto=format&fit=crop&w=1400&q=80",
};

export default function Home() {
  return (
    <main className="lg:pl-[var(--rail-width)] pt-14 lg:pt-0">
      {/* 01 — POČETAK */}
      <DiptychSection
        id="pocetak"
        number="01"
        imageSide="left"
        imageSrc={IMG.cove}
        imageAlt="Noćna uvala i svjetla marine na šibenskoj rivijeri, blizu Vodica"
        caption="VODICE · ŠIBENSKO-KNINSKA ŽUPANIJA"
      >
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground">KONOBA · STEAKHOUSE · VODICE</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-foreground">
            Konoba <em className="not-italic text-accent">Draži</em>
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Draži. Riječ koja zvuči kao <em>draga</em> — mali zaljev u kojem se more smiri prije nego dotakne
            kamen. Kad su se 1891. Vodice odvojile u samostalnu općinu, među osnivačkim naseljima bile su i
            Dražice — susjedni zaselak istog korijena imena. Poklapa li se konoba s tim točnim mjestom, teško je
            sa sigurnošću tvrditi; no ime nosi taj isti, primorski prizvuk uvale.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Obiteljski steakhouse i konoba u Vodicama — mjesto gdje se domaća kuhinja i potrebe gostiju koji
            dolaze izdaleka susreću za istim stolom, uz dugu dalmatinsku večer.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-sm tracking-[0.08em] text-accent-foreground transition-colors hover:bg-[var(--button-primary-hover-bg)]"
            >
              Nazovi {PHONE}
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--button-ghost-border)] px-6 py-3 font-mono text-sm tracking-[0.08em] text-foreground transition-colors hover:border-[var(--button-ghost-hover-border)] hover:text-accent"
            >
              Grgurev Tonča 2, Vodice
            </a>
          </div>
        </Reveal>
      </DiptychSection>

      {/* 02 — PRIČA */}
      <DiptychSection
        id="prica"
        number="02"
        imageSide="right"
        imageSrc={IMG.interior}
        imageAlt="Kameni interijer stare dalmatinske konobe s toplim svjetlom"
        caption="ETNO AMBIJENT · INTERIJER I TERASA"
        tone="panel"
      >
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground">PRIČA</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight text-foreground">
            Korak od crkve sv. Križa
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Vodice se prvi put spominju u šibenskom zapisu iz 1402. godine, uz gradnju crkve sv. Križa —
            iste crkve pored koje danas stoji konoba. Rijetko koje mjesto u gradu nosi tako izravnu vezu s
            početkom Vodica.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Gosti opisuju ambijent kao pravi dalmatinski štih koji ima svoj šarm — star, etno uređen prostor,
            jednako u interijeru i vani na terasi. Konoba je obiteljska: ljubazna, direktna posluga koju gosti
            prepoznaju i pamte, uključujući i one koji se vraćaju iz daljine, iz Australije do susjednog
            Šibenika.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-sm leading-relaxed text-muted-foreground/80">
            Ocjene su, kao i u svakoj živoj konobi, šarolike — no ono što se ponavlja jesu riječi &ldquo;ljubazno
            osoblje&rdquo;, &ldquo;domaća atmosfera&rdquo; i &ldquo;vraćamo se&rdquo;.
          </p>
        </Reveal>
      </DiptychSection>

      {/* 03 — TRPEZA */}
      <DiptychSection
        id="trpeza"
        number="03"
        imageSide="left"
        imageSrc={IMG.grill}
        imageAlt="Meso na žaru iznad žeravice, priprema na roštilju"
        caption="ŽAR · ROŠTILJ · DOMAĆA KUHINJA"
      >
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground">TRPEZA</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight text-foreground">S roštilja, iz konobe</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Draži je prvenstveno steakhouse i grill konoba — s roštilja stižu odresci, ćevapi i piletina, uz
            ponudu za vegetarijance. Iz kuhinje dolaze grillani losos, pohana riba, tjestenine i pločice sireva.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground">
            <li>— odresci</li>
            <li>— ćevapi</li>
            <li>— grillani losos</li>
            <li>— pohana riba</li>
            <li>— tjestenine</li>
            <li>— pileća krilca</li>
            <li>— pločice sireva</li>
            <li>— domaće vino</li>
          </ul>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-sm leading-relaxed text-muted-foreground/80">
            Cijene su, prema iskustvima gostiju, poštene i u srednjem rangu za Vodice. Kao i u mnogim manjim
            konobama, isplati se prije rezervacije ili dolaska nazvati i provjeriti aktualnu ponudu i način
            plaćanja.
          </p>
        </Reveal>
      </DiptychSection>

      {/* 04 — VODICE */}
      <DiptychSection
        id="vodice"
        number="04"
        imageSide="right"
        imageSrc={IMG.marina}
        imageAlt="Marina u Vodicama noću, brodovi i svjetla na rivi"
        caption="ŠIBENSKA RIVIJERA · MARINA"
        tone="panel"
      >
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground">VODICE</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight text-foreground">
            Marina, rivijera, dugo ljeto
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Vodice su jedna od najživljih nautičkih destinacija šibenske rivijere — mjesto s velikom marinom,
            dugom rivom i ljetnim noćima koje traju do kasno. Grad je stoljećima živio od izvoza pitke vode, po
            čemu je i dobio ime, prije nego što se okrenuo turizmu i nautici.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Konoba Draži smještena je u Grgurev Tonči, korak od centra i rive — u kvartu u kojem se miješaju
            lokalni život i gosti koji provode večer uz jelo i vino nakon dana na plaži ili šetnje uz more.
          </p>
        </Reveal>
      </DiptychSection>

      {/* 05 — KONTAKT */}
      <DiptychSection
        id="kontakt"
        number="05"
        imageSide="left"
        imageSrc={IMG.terrace}
        imageAlt="Stol na terasi konobe u sumrak, svijeće i topla rasvjeta"
        caption="TERASA · VEČER · DOBRODOŠLI"
      >
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground">KONTAKT</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight text-foreground">
            Rezervacije i radno vrijeme
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-base text-muted-foreground">
            <dt className="font-mono text-xs tracking-[0.14em] text-muted-foreground/70 pt-1">RADNO VRIJEME</dt>
            <dd>Svaki dan, otprilike 17 – 24h. Radno vrijeme zna varirati sezonski — najbolje je nazvati unaprijed.</dd>
            <dt className="font-mono text-xs tracking-[0.14em] text-muted-foreground/70 pt-1">ADRESA</dt>
            <dd>Grgurev Tonča 2, 22211 Vodice</dd>
            <dt className="font-mono text-xs tracking-[0.14em] text-muted-foreground/70 pt-1">TELEFON</dt>
            <dd>
              <a href={`tel:${PHONE_TEL}`} className="text-accent hover:underline">
                {PHONE}
              </a>
            </dd>
          </dl>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-sm leading-relaxed text-muted-foreground/80">
            Ocjene gostiju (srpanj 2026): Google 4,5/5 (397 recenzija) · TripAdvisor 3,9/5 (53 recenzije,
            ~44. od 81 restorana u Vodicama) · Facebook 4,4/5 (26 recenzija).
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-sm tracking-[0.08em] text-accent-foreground transition-colors hover:bg-[var(--button-primary-hover-bg)]"
            >
              Nazovi konobu
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--button-ghost-border)] px-6 py-3 font-mono text-sm tracking-[0.08em] text-foreground transition-colors hover:border-[var(--button-ghost-hover-border)] hover:text-accent"
            >
              Otvori na karti
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="pt-10 font-mono text-xs tracking-[0.14em] text-muted-foreground/60 border-t border-border">
            © {new Date().getFullYear()} Konoba Draži, Vodice.
          </p>
        </Reveal>
      </DiptychSection>
    </main>
  );
}
