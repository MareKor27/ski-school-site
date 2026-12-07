import {
  Phone,
  AtSign,
  Globe,
  Hotel,
  ExternalLink,
  CircleDollarSign,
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
import { OfferIntroImage } from "~/features/app/components/offerIntroImage/OfferIntroImage";
import {
  CategoryBox,
  CategoryBoxesContener,
  CategoryDescription,
  CategoryIcon,
} from "~/features/app/components/offerBoxCategoryInformation/OfferBoxCategoryInformation";

export function SkiingInAustriaView() {
  const s = useStyles(style);
  const canonicalUrl = useCanonicalLink();
  return (
    <Contener className="body-arranged-md">
      <Helmet>
        <title>
          NARTY W AUSTRII 2027(II TYDZIEŃ FERII MAZOWIECKICH) - FigowSki Sport
        </title>
        <meta
          name="description"
          content="Narty w Austrii 2027 – II tydzień ferii mazowieckich z FigowSki Sport! Odkryj alpejskie stoki, doskonałe warunki narciarskie i niezapomniany zimowy wyjazd. Zarezerwuj miejsce!"
        />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Content className={"content"}>
        <Breadcrums
          namePage={
            "Zima-Oferta 26/27 / Narty w Austrii 2027 (BAD KLEINKIRCHHEIM)"
          }
        />

        <TextBox>
          <h1>Narty w Austrii 2027 (II tydzień ferii mazowieckich)</h1>
          <OfferIntroImage
            srcImage="/images/trips/2027/austria/wyjazd-do-austrii-2027.webp"
            altImage="BAD KLEINKIRCHHEIM w Austrii - wyjazd narciarski 2027"
            title="Region narciarski: BAD KLEINKIRCHHEIM, Austria"
            srcFlagImage="/images/trips/flag/austria-flag.webp"
            altFlagImage="Flaga austriacka"
            dateOfTheTrip="06-13 II 2027"
            description="(II tydzień ferii mazowieckich)"
          />
        </TextBox>
        <TextBox>
          <h2>All inclusive dla dzieci, odpoczynek dla rodziców!</h2>
          <p>Rodzinny wyjazd narciarski, oferta ze skipassem!</p>

          <h2>RODZINNY WYJAZD NARCIARSKI - razem, ale osobno!</h2>
          <p>
            Region narciarski Bad Kleinkirchheim, to jeden z&nbsp;najbardziej
            atrakcyjnych regionów narciarskich w&nbsp;Karyntii, który świetnie
            łączy narciarstwo, rodzinny wypoczynek i&nbsp;Wellness. Położony w
            malowniczych górach Nockberge. Oferuje aż 103 km doskonale
            przygotowanych tras i&nbsp;24 wyciągi oraz kolejki. To miejsce dla
            naprawdę różnych narciarzy. Znajdziemy tu szerokie i&nbsp;komfortowe
            trasy niebieskie, wiele czerwonych tras idealnych do doskonalenia
            jazdy oraz wymagające odcinki czarne. Na bardziej zaawansowanych,
            czeka również słynna trasa Pucharu Świata "Karnten - Franz Klammer".
          </p>
        </TextBox>
        <CategoryBoxesContener>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <Hotel size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="ZAKWATEROWANIE">
              <h6>Lokalizacja</h6>
              <p>
                Zakwaterowani będziemy w:{" "}
                <h6>
                  Appartements Thermenblick{" "}
                  <a
                    href="https://www.appartements-bkk.at"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    link <ExternalLink size={15} strokeWidth={1} />
                  </a>
                </h6>
              </p>
              <p>
                {" "}
                Te apartamenty, polecam szczególnie rodzinom, parom, grupom,
                które chcą połączyć wygodny pobyt z bliskością stoków oraz term.
                To dobre miejsce dla osób ceniących spokojną lokalizację, łatwy
                dostęp do infrastruktury narciarskiej i możliwość relaksu,
                bezpośrednio po powrocie z gór. Apartamenty zlokalizowane są
                komfortowo, w samym sercu Bad Kleinkirchheim. Tak właśnie może
                wyglądać zimowy wypoczynek w Karyntii.
              </p>
              <br />
              <p>
                <b>1. Low Budget Studio Widmann, Wasserstraße 6 </b>
                <br />
                Studio niskobudżetowe (max. 2 osoby)
              </p>
              <p>
                <b>2. 1-bedroom-Appartment TYP B Wuksch, Wasserstraße 1 </b>
                <br />
                Apartament jednopokojowy typ B (max. 3 osoby)
              </p>
              <p>
                <b>3. 1-bedroom -Apartment TYP C Wurzinger, Wasserstraße 10 </b>
                <br />
                Apartament jednopokojowy typ C (max. 4 osoby)
              </p>
              <p>
                <b>4. 2-bedroom-Apartment Tyb D Raab, Wasserstraße 8 </b>
                <br />
                Apartament dwupokojowy typ D (max 6 osób)
              </p>
              <p>
                <b>5. 2-bedroom-Apartment Tyb D Tritscher, Wasserstraße 10 </b>
                <br />
                Apartament dwupokojowy typ D (max 6 osób)
              </p>
              <p>
                <b>6. Low Budget Studio Ruheoase, Brunnenstrabe 4 </b>
                <br />
                Studio niskobudżetowe (max. 2 osoby)
              </p>
              <p>
                <b>
                  7. 1-bedroom -Apartment TYP C Sonnensuite, Brunnenstraße 4
                </b>
                <br />
                Apartament jednopokojowy typ C (max. 4 osoby)
              </p>
              <p>
                <b>
                  8. 1-bedroom -Apartment TYP C Kaisersuite, Brunnenstraße
                  4{" "}
                </b>
                <br />
                Apartament jednopokojowy typ C (max. 4 osoby)
              </p>
              <p>
                <b>9. 2-bedroom-Apartment Tyb D TOP1, Maibrunnenweg 38 </b>
                <br />
                Apartament dwupokojowy typ D (max 6 osób)
              </p>
              <p>
                <b>10. 2-bedroom-Apartment Tyb D TOP2, Maibrunnenweg 38 </b>
                <br />
              </p>
            </CategoryDescription>
          </CategoryBox>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <CircleDollarSign size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="CENA">
              <div>
                <h6>CENA PRZYKŁADOWA DLA APARTAMENTU TYP: C</h6>
                <br />
                <ul>
                  <li>
                    Cena osoby dorosłej w Apartamencie typu C od:{" "}
                    <b>4150 PLN</b>
                  </li>
                  <li>
                    Cena dla dzieci <b>do 12 roku życia (ur. od 07.02.2014)</b>{" "}
                    lat w Apartamencie typu C od: <b>2500 PLN</b>
                  </li>
                  <li>
                    Cena dla młodzieży{" "}
                    <b>do 18 roku życia (ur. od 07.02.2008)</b> w Apartamencie
                    typu C od: <b>3315 PLN</b>
                  </li>
                  <li>
                    Cena dla młodzieży <b>(ur. od 07.02.2008 - 06.02.2011)</b> w
                    Apartamencie typu C od: <b>3720 PLN</b>
                  </li>
                </ul>
                <h6>CENA ZAWIERA: </h6>
                <br />
                <ul>
                  <li>
                    <b>Gwarancję śniegu!</b>
                  </li>
                  <li>zakwaterowanie w apartamentach 7 noclegów</li>
                  <li>
                    <b>
                      6 dniowy skipass Bad Kleinkirchheim wraz z wstępem na
                      termy.
                    </b>
                    <br />
                    Każdy wielodniowy karnet narciarski/wstęp do term w Bad
                    Kleinkirchheim na 2 dni lub więcej uprawnia posiadacza do
                    WYBORU między jednodniowym narciarstwem w godzinach
                    9:00–16:00 w ośrodku Bad Kleinkirchheim LUB wejściem do spa
                    Thermal Römerbad w godzinach otwarcia. Prosimy pamiętać, że
                    „bilet wyboru” nie obejmuje korzystania z sauny w Thermal
                    Römerbad. Jednak goście, którzy chcą skorzystać z sauny,
                    mogą to zrobić, pod warunkiem dopłaty zgodnie z aktualnym
                    cennikiem.
                  </li>
                  <li>zawody narciarskie</li>
                  <li>nagrody na zakończenie wyjazdu</li>
                  <li>
                    zajęcia popołudniowe dla dzieci z instruktorami: 18:00 -
                    19:30
                  </li>
                  <li>narciarnię - z hotelowymi grzałkami</li>
                  <li>opiekę organizatora</li>
                  <li>ubezpieczenie NNW, KL i OC z rozszerzeniem SKI</li>
                  <li>koszty składki TFG oraz TFP</li>
                </ul>
                <h6>CENA NIE ZAWIERA: </h6>
                <br />
                <ul>
                  <li>wyżywienia</li>
                  <li>szkolenia narciarskiego</li>
                  <li>
                    dojazdu na miejsce, organizujemy na życzenie transfer z
                    dworca kolejowego w Villach
                  </li>
                  <li>
                    podatku lokalnego 4,5 Euro/os/dzień dla osób pow. 16 roku
                    życia
                  </li>
                  <li>5 Euro kaucja za karnet</li>
                </ul>
              </div>
              <div>
                <h6>Szkolenie narciarskie dodatkowo płatne:</h6>
                <p>
                  🎫Szkolenie narciarskie realizowane przez Licencjonowaną
                  Szkołę Narciarską Figowski Sport
                </p>

                <ul>
                  <li>Szkolenie narciarskie dla dorosłych (5-7 os) 420 €</li>
                  <li>
                    Szkolenie narciarskie dla dzieci i młodzieży (5-7 os) 420 €
                  </li>
                  <li>
                    Narciarskie przedszkole (2-4 os) 515 €, ew. dopłata do
                    strefy przedszkola narciarskiego!
                  </li>
                  <li>
                    Szkolenie sportowe dla młodzieży w wieku 12-17 lat i dla
                    dorosłych 420 €
                  </li>
                  <li>Szkolenie indywidualne – wycena indywidualna</li>
                </ul>
              </div>
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <Phone size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="INFORMACJE, REZERWACJE, POMOC I KONTAKT">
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
      </Content>
    </Contener>
  );
}
