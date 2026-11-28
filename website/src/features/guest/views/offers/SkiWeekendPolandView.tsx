import {
  Phone,
  AtSign,
  Globe,
  Hotel,
  ExternalLink,
  Trophy,
  MountainSnow,
  HandCoins,
} from "lucide-react";

import { Helmet } from "react-helmet-async";
import { Breadcrums } from "~/components/breadcrumbs/Breadcrumbs";
import { Contener } from "~/components/contener/Contener";
import { Content } from "~/components/content/Content";
import style from "~/components/content/Content.module.scss";
import { Gallery } from "~/components/gallery/Gallery";
import { TextBox } from "~/components/textbox/TextBox";
import { useCanonicalLink } from "~/hooks/useCanonicalLink";
import useStyles from "~/hooks/useStyle";
import { Link } from "react-router-dom";
import {
  CategoryBox,
  CategoryBoxesContener,
  CategoryDescription,
  CategoryIcon,
} from "~/features/app/components/offerBoxCategoryInformation/OfferBoxCategoryInformation";

export function SkiWeekendPolandView() {
  const s = useStyles(style);
  const canonicalUrl = useCanonicalLink();
  return (
    <Contener className="body-arranged-md">
      <Helmet>
        <title>
          Weekend w polskich górach - Polska, Szkoła narciarska FigowSki Sport
        </title>
        <meta
          name="description"
          content="Figowski Sport organizuje weekend narciarski w Jaworkach. Zapraszamy do zapoznania się z ofertą!"
        />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Content className={"content"}>
        <Breadcrums namePage={"Zima-Oferta / Weekend w polskich górach"} />
        <TextBox>
          <h1>Weekend w polskich górach</h1>

          <img
            className={s(`contentimg imgRight`)}
            src="/images/trips/2026/winter/jaworki/jaworki-2026-2.webp"
            alt={"Stok w Jaworkach rano"}
          />
          <h2>termin: ustalamy wspólnie :-)</h2>
          {/* <h3>
            Jaworki-Homole (Pieniny), k. Szczawnicy <br /> Arena Narciarska
            Jaworki-Homole <br /> Pensjonat Willa Hanka
          </h3> */}
          <p>
            {" "}
            <b> Cześć Narciarze!</b>
          </p>
          <p>
            W górach zaczyna sypać śnieg i&nbsp;wraca prawdziwa nowa zima
            2026/2027 - cudowna informacja w&nbsp;nowym sezonie narciarskim.
            Jeżeli potrzebujesz zorganizować narciarski wyjazd dla rodziny,
            grupy znajomych lub szkolny dla klas lub sportowy klubowy, zapraszam
            do kontaktu i&nbsp;rozmowy w&nbsp;celu ustalenia wspólnie celów oraz
            potrzeb takiego wyjazdu. Pomożemy Ci w rezerwacji świetnego miejsca
            noclegowego, zorganizujemy szkolenie narciarskie, a&nbsp;resztę
            wolnego czasu dopełnimy w&nbsp;sposób szyty na miarę Waszych potrzeb
            🙂.
          </p>
          <p>Przykładowa propozycja wyjazdu weekendowego:</p>
          <p>
            Wyjazd często ma charakter przedłużonego weekendu: wyjazd
            w&nbsp;czwartek po szkole lub po pracy i&nbsp;powrót po niedzielnych
            nartach, 3 pełne dni narciarskie na stoku (piątek, sobota,
            niedziela). Szkolenie w&nbsp;grupach lub indywidualnie
            w&nbsp;zależności od zapisów, poziomu zaawansowania i&nbsp;wieku
            narciarzy lub snowboardzistów.
          </p>
          <p>
            Weekendowy wyjazd narciarski do malownicze Pieniny, to już
            sprawdzona przez nas propozycja z&nbsp;wcześniejszych sezonów.
            Zawsze goszczą nas bardzo życzliwi i&nbsp;gościnni gospodarze
            pensjonatów, Stacji Narciarskich oraz gaździny z&nbsp;góralskich
            sprawdzonych restauracji. Każdy z&nbsp;Państwa będzie miał możliwość
            w&nbsp;mniej lub bardziej kameralnych ośrodkach wyjeździć się na
            nartach, zrelaksować, posmakować regionalnych dań oraz aktywnie
            z&nbsp;rodziną czy przyjaciółmi spędzić czas na stoku
            i&nbsp;oczywiście szkoleniowo z&nbsp;naszą kadrą instruktorów 🙂.
          </p>
        </TextBox>
        <CategoryBoxesContener>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <Hotel size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="ZAKWATEROWANIE">
              <img
                className={s(`contentimg imgRight`)}
                src="/images/trips/2026/winter/jaworki/jaworki-2026-7.webp"
                alt={"Willa Hanka przy Stoku Jaworki"}
              />
              {/* <h6>
                WILLA HANKA{" "}
                <a
                  href="https://www.willahanka.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  link <ExternalLink size={15} strokeWidth={1} />
                </a>
              </h6> */}

              <h6>Lokalizacja</h6>
              <p>
                Wspólnie wybieramy i dopasowujemy do potrzeb oraz ilości osób w
                grupie.
              </p>
              <h6>Udogodnienia (staramy się, by było to standardem)</h6>
              <ul>
                <li>dostęp do Wi-Fi</li>
                <li>
                  przestronna narciarnia z grzałkami na buty <br /> i dodatkowym
                  miejscem na narty, kije i&nbsp;kaski
                </li>
                <li>miejsca parkingowe na ogrodzonym terenie posesji</li>
                <li>wypożyczalnia sprzętu na&nbsp;terenie pensjonatu</li>
              </ul>
              <h6>Wyżywienie</h6>
              <ul>
                <li>
                  śniadanie w hotelu/pensjonacie lub na życzenie we&nbsp;własnym
                  zakresie (pensjonat wówczas posiada w&nbsp;pełni wyposażone
                  aneksy kuchenne z&nbsp;dużą przestrzenną jadalnią do
                  spożywania posiłków lub spotkań integracyjnych
                </li>
                <li>
                  lunch na stoku (różnorodne menu na ciepło i&nbsp;zimno
                  w&nbsp;karczmie przy samym wyciągu)
                </li>
                <li>
                  obiad/kolacja w hotelu / pensjonacie lub propozycja wykupienia
                  wspólnego posiłku w&nbsp;sprawdzonej przez nas restauracji
                  (wybór z&nbsp;karty wg Państwa gustu i&nbsp;smaku
                  i&nbsp;przeważnie takie miejsce znajduje się bardzo blisko
                  pensjonatu bez konieczności dojazdu samochodem)
                </li>
              </ul>
            </CategoryDescription>
            {/* <CategoryIcon>
              <Soup size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="WYŻYWIENIE">
              <ul>
                <li>
                  śniadanie we własnym zakresie (pensjonat posiada 2 w pełni
                  wyposażone aneksy kuchenne z dużą przestrzenną jadalnią do
                  spożywania posiłków lub spotkań integracyjnych
                </li>
                <li>
                  lunch na stoku (różnorodne menu na ciepło i zimno w karczmie
                  przy samym wyciągu)
                </li>
                <li>
                  obiad/kolacja: propozycja wykupienia wspólnego posiłku w
                  Restauracji Bacówka (wybór z karty wg Państwa gustu i smaku){" "}
                  <a
                    href="https://www.bacowkajaworki.nrs.pl/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    więcej <ExternalLink size={15} strokeWidth={1} />
                  </a>{" "}
                  <br />
                  (bardzo blisko pensjonatu bez konieczności dojazdu samochodem)
                </li>
              </ul>
            </CategoryDescription> */}
          </CategoryBox>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <Trophy size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="SZKOLENIE NARCIARSKIE">
              <ul>
                <li>szkoła narciarska FigowSki Sport z licencją SITN (A+D)</li>
                <li>przedszkole narciarskie dla dzieci</li>
                <li>
                  szkolenie w grupach: ok. 5h dziennie (dla
                  dzieci/młodzieży/dorosłych) z&nbsp;przerwą na lunch
                  w&nbsp;połowie dnia szkolenia
                </li>
                <li>
                  w zależności od zapisów postaramy się stworzyć grupy
                  szkoleniowe z&nbsp;podziałem na wiek i&nbsp;poziom
                  zaawansowania kursantów
                </li>
                <li>
                  możliwość rezerwacji lekcji indywidualnych po wcześniejszym
                  umówieniu
                </li>
                <li>
                  video-coaching - analiza materiału ze szkolenia na stoku
                  podczas wieczornych animacji
                </li>
                <li>
                  możliwość treningu jazdy sportowej na tyczkach dla bardziej
                  zaawansowanych narciarzy i&nbsp;snowboardzistów, w&nbsp;tym
                  osób dorosłych ;-)
                </li>
              </ul>
            </CategoryDescription>
          </CategoryBox>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <MountainSnow size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="CENA WYJAZDU (ZE SZKOLENIEM LUB BEZ):">
              <h6>Cena ustalana jest indywidualnie dla grupy i zawiera:</h6>

              <ul>
                <li>noclegi w pensjonacie/hotelu</li>
                <li>
                  całodzienne skipass-y w Stacji Narciarskiej blisko naszego
                  miejsca zakwaterowania
                </li>
                <li>opiekę organizatora na miejscu</li>
                <li>
                  realizację programu animacyjnego i sportowego przez
                  instruktorów
                </li>
                <li>wyżywienie</li>
                <li>opcjonalnie transport na miejsce i powrót </li>
                <li>dla chętnych szkolenie narciarskie</li>
              </ul>
              {/* <h6>Cena nie zawiera:</h6>
              <ul>
                <li>transportu na miejsce i powrót</li>
                <li>wyżywienia</li>
                <li>szkolenia narciarskiego w grupach lub indywidualnie</li>
                <li>
                  opcjonalnie udziału w treningowych przejazdach sportowych na
                  slalomie – trening na tyczkach
                </li>
              </ul> */}
            </CategoryDescription>
            <CategoryIcon>
              <HandCoins size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="Opcje SZKOLENIA narciarskiego:">
              <ul>
                <li>
                  szkolenie grupowe – <b>dzieci x ilość dni pobytu</b> (ok. 4-5
                  - 5,5h/dzień)
                </li>
                <li>
                  szkolenie grupowe – <b>dorośli x ilość dni pobytu</b> (ok.
                  4,5h/dzień)
                </li>
                <li>szkolenie indywidualne: (po wcześniejszym umówieniu)</li>
                <li>
                  trening jazdy sportowej na tyczkach: (trening poranny lub
                  popołudniowy dla zaawansowanych)
                </li>
              </ul>
            </CategoryDescription>
          </CategoryBox>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <Phone size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="Rezerwacja i kontakt">
              <br />
              <p>FigowSki Sport</p>
              <p>Michał Jaśkiewicz</p>
              <p>
                <a href="tel:+48517933264" className={s(`offer-box-link`)}>
                  <Phone size={15} strokeWidth={1} /> +48 517 933 264
                </a>
              </p>
              <p>
                <a
                  href="mailto:figowskisport@gmail.com"
                  className={s(`offer-box-link`)}
                >
                  <AtSign size={15} strokeWidth={1} /> figowskisport@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="https://www.facebook.com/FigowSkiSport"
                  target="_blank"
                  className={s(`offer-box-link`)}
                >
                  <Globe size={15} strokeWidth={1} />{" "}
                  www.facebook.com/FigowSkiSport
                </a>
              </p>
              <br />
              <p>
                Rejestr Organizatorów Turystyki: nr 3007 <br /> Michał
                Jaśkiewicz Figowski Sport
              </p>
            </CategoryDescription>
          </CategoryBox>
        </CategoryBoxesContener>
        <TextBox className={"text-center"}>
          <Gallery galeryName={"jaworki-2026"} />
          <h2>
            <Link to="/kontakt">
              Zapraszamy do kontaktu i&nbsp;do&nbsp;zobaczenia na stoku!{" "}
            </Link>
          </h2>
        </TextBox>
      </Content>
    </Contener>
  );
}
