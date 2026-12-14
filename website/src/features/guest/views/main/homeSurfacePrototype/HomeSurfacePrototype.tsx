// PROTOTYPE ONLY, throwaway. Answers the wayfinder ticket
// "Solid sections or photo background, and which accent?" (#19):
// the home page in the section order from #17, rendered with two switches:
//   surface: "photo" (today's full-page photo + translucent navy boxes)
//            "solid" (full-width sections alternating white / pale blue / navy)
//   accent:  "orange" (A, #F28C28) or "red" (C, #D62839)
// The Hero's form is NOT being judged here (that is "What replaces the slider
// in the Hero?"): it is a plain static image in both surfaces.
// Text in [square brackets] is placeholder content still to come from the owner.
import { Link } from "react-router-dom";
import { Paths } from "~/features/app/constants/Paths";
import style from "./HomeSurfacePrototype.module.scss";

// body: how sections 2-8 sit on the page; heroBleed / closingBleed: whether
// the Hero / closing banner are full-width photos with a navy gradient.
export type Surface = "photo" | "solid" | "bands" | "dark";
export type Accent = "orange" | "red";

const trips = [
  {
    title: "Narty w Austrii: Kaunertal & Pitztal",
    when: "30.01 – 06.02.2027",
    note: "I tydzień ferii mazowieckich",
    image: "/images/trips/2027/austria/austria-ski-kaunertal&pitztal.webp",
    to: Paths.OFFER.SKIING_IN_AUSTRIA_KAUNERTAL_PITZTAL.absolute,
  },
  {
    title: "Narty w Austrii: Bad Kleinkirchheim",
    when: "06 – 13.02.2027",
    note: "II tydzień ferii mazowieckich",
    image: "/images/trips/2027/austria/wyjazd-do-austrii-2027.webp",
    to: Paths.OFFER.SKIING_IN_AUSTRIA_BAD_KLEINKIRCHHEIM.absolute,
  },
];

const reviews = [
  "[Przykładowa opinia z Google: do uzupełnienia prawdziwymi opiniami.] Syn po trzech lekcjach sam zjeżdża z górki!",
  "[Przykładowa opinia.] Świetne podejście do dzieci, zabawa i konkret.",
  "[Przykładowa opinia.] Wyjazd do Włoch zorganizowany perfekcyjnie.",
];

export function HomeSurfacePrototype({
  surface,
  accent,
  heroBleed,
  closingBleed,
}: {
  surface: Surface;
  accent: Accent;
  heroBleed: boolean;
  closingBleed: boolean;
}) {
  const cls = (...names: string[]) =>
    names.map((n) => style[n]).filter(Boolean).join(" ");

  return (
    <div
      className={cls(
        "proto",
        `surface-${surface}`,
        `accent-${accent}`,
        heroBleed ? "hero-bleed" : "",
        closingBleed ? "closing-bleed" : ""
      )}
    >
      {/* 1. Hero */}
      <section className={cls("section", "hero", "tone-navy")}>
        {heroBleed && (
          <img
            className={style["bleed-image"]}
            src="/images/slider/slider1.webp"
            alt="Narciarze na stoku"
          />
        )}
        <div className={style["hero-content"]}>
          <h1>Szkoła narciarska na Górce Szczęśliwickiej w Warszawie</h1>
          <p>
            Lekcje nart i snowboardu dla dzieci i dorosłych z instruktorami PZN
            i SITS. Od zabawy do sportu.
          </p>
          <div className={style.ctas}>
            <Link className={style["cta-primary"]} to={Paths.SCHEDULE.INDEX.absolute}>
              Zarezerwuj lekcję
            </Link>
            <Link className={style["cta-secondary"]} to={Paths.CONTACT.absolute}>
              Kontakt
            </Link>
          </div>
          <Link className={style["trip-strip"]} to={trips[0].to}>
            <span className={style["date-label"]}>Ferie 2027</span>
            Narty w Austrii · {trips[0].when} →
          </Link>
        </div>
      </section>

      {/* 2. Lessons / Trips path cards */}
      <section className={cls("section", "tone-white")}>
        <h2>Co dla Ciebie?</h2>
        <div className={style.paths}>
          <Link className={style.card} to={Paths.PRICE_LIST.absolute}>
            <img src="/images/content/box-glowna-1.webp" alt="Lekcja na stoku" />
            <div>
              <h3>Lekcje w Warszawie</h3>
              <p>Indywidualne i grupowe zajęcia na Górce Szczęśliwickiej.</p>
              <span className={style.more}>Cennik lekcji →</span>
            </div>
          </Link>
          <Link className={style.card} to={Paths.OFFER.INDEX.absolute}>
            <img
              src="/images/trips/2027/austria/hotel-kaunertal&pitztal.webp"
              alt="Wyjazd narciarski"
            />
            <div>
              <h3>Wyjazdy narciarskie</h3>
              <p>Austria, Włochy, polskie góry i wyjazdy jednodniowe.</p>
              <span className={style.more}>Zobacz wyjazdy →</span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Trust strip */}
      <section className={cls("section", "tone-pale", "trust")}>
        <div>
          <strong>PZN · SITS</strong>
          <span>licencjonowani instruktorzy</span>
        </div>
        <div>
          <strong>[X] lat</strong>
          <span>na stoku</span>
        </div>
        <div>
          <strong>[N]+</strong>
          <span>kursantów</span>
        </div>
        <div>
          <strong>[5,0 ★]</strong>
          <span>w Google</span>
        </div>
      </section>

      {/* 4. Upcoming Trips */}
      <section className={cls("section", "tone-white")}>
        <h2>Najbliższe wyjazdy</h2>
        <div className={style.trips}>
          {trips.map((t) => (
            <Link key={t.to} className={style.card} to={t.to}>
              <img src={t.image} alt={t.title} />
              <div>
                <span className={style["date-label"]}>{t.when}</span>
                <h3>{t.title}</h3>
                <p>{t.note}</p>
                <span className={style.more}>Szczegóły i ceny →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Your Instructor */}
      <section className={cls("section", "tone-navy", "instructor")}>
        <img src="/images/content/newbox1.webp" alt="Michał Jaśkiewicz na stoku" />
        <div>
          <h2>Twój instruktor</h2>
          <p>
            Nazywam się Michał Jaśkiewicz. Jestem licencjonowanym instruktorem
            Stowarzyszenia Trenerów i Instruktorów PZN i założycielem Szkoły
            Narciarskiej FigowSki Sport. Uczę dzieci i dorosłych tak, jak
            uwielbiają dzieci: <b>od zabawy do prawdziwej pasji</b>.
          </p>
          <Link className={style["cta-secondary"]} to={Paths.ABOUT_US.absolute}>
            Poznaj nas
          </Link>
        </div>
      </section>

      {/* 6. Google Reviews */}
      <section className={cls("section", "tone-pale")}>
        <h2>Opinie kursantów</h2>
        <div className={style.reviews}>
          {reviews.map((r) => (
            <blockquote key={r}>
              <span className={style.stars}>★★★★★</span>
              <p>{r}</p>
            </blockquote>
          ))}
        </div>
        <a className={style["section-link"]} href="#">
          [Wszystkie opinie w Google →]
        </a>
      </section>

      {/* 7. Gallery teaser */}
      <section className={cls("section", "tone-white")}>
        <h2>Galeria</h2>
        <div className={style.gallery}>
          {[1, 5, 9, 13, 17, 21].map((n) => (
            <img
              key={n}
              src={`/images/gallery/one/gallery-one-${n}.webp`}
              alt="Zdjęcie ze szkolenia"
            />
          ))}
        </div>
        <Link className={style["section-link"]} to={Paths.GALLERY.absolute}>
          Zobacz galerię →
        </Link>
      </section>

      {/* 8. Closing CTA banner */}
      <section className={cls("section", "tone-navy", "closing")}>
        {closingBleed && (
          <img
            className={style["bleed-image"]}
            src="/images/content/paralaks-1.webp"
            alt="Grupa dzieci na nartach"
          />
        )}
        <h2>Zmieniamy marzenia w rzeczywistość</h2>
        <p>Umów pierwszą lekcję albo zapytaj o wyjazd.</p>
        <div className={style.ctas}>
          <Link className={style["cta-primary"]} to={Paths.SCHEDULE.INDEX.absolute}>
            Zarezerwuj lekcję
          </Link>
          <Link className={style["cta-secondary"]} to={Paths.CONTACT.absolute}>
            Kontakt
          </Link>
        </div>
      </section>

      {/* Floating call / book button (mobile only) */}
      <div className={style.floating}>
        <a href="tel:+48517933264">Zadzwoń</a>
        <Link to={Paths.SCHEDULE.INDEX.absolute}>Zarezerwuj</Link>
      </div>
    </div>
  );
}
