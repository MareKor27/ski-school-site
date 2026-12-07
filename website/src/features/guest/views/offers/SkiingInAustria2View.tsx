import {
  Phone,
  AtSign,
  Globe,
  Hotel,
  ExternalLink,
  CircleDollarSign,
  AlarmClock,
} from "lucide-react";

import { Helmet } from "react-helmet-async";
import { Breadcrums } from "~/components/breadcrumbs/Breadcrumbs";
import { Contener } from "~/components/contener/Contener";
import { Content } from "~/components/content/Content";
import style from "~/components/content/Content.module.scss";

import { TextBox } from "~/components/textbox/TextBox";
import { useCanonicalLink } from "~/hooks/useCanonicalLink";
import useStyles from "~/hooks/useStyle";

import { OfferIntroImage } from "~/features/app/components/offerIntroImage/OfferIntroImage";
import {
  CategoryBox,
  CategoryBoxesContener,
  CategoryDescription,
  CategoryIcon,
} from "~/features/app/components/offerBoxCategoryInformation/OfferBoxCategoryInformation";

export function SkiingInAustria2View() {
  const s = useStyles(style);
  const canonicalUrl = useCanonicalLink();
  return (
    <Contener className="body-arranged-md">
      <Helmet>
        <title>
          NARTY W AUSTRII 2027 (I TYDZIEŃ FERII MAZOWIECKICH) - FigowSki Sport
        </title>
        <meta
          name="description"
          content="Narty w Austrii 2027 – I tydzień ferii mazowieckich z FigowSki Sport! Odkryj alpejskie stoki, doskonałe warunki narciarskie i niezapomniany zimowy wyjazd. Zarezerwuj miejsce!"
        />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Content className={"content"}>
        <Breadcrums
          namePage={
            "Zima-Oferta 26/27 / Narty w Austrii 2027 (KAUNERTAL & PITZTAL)"
          }
        />

        <TextBox>
          <h1>Narty w Austrii 2027 (I tydzień ferii mazowieckich)</h1>
          <OfferIntroImage
            srcImage="/images/trips/2027/austria/austria-ski-kaunertal&pitztal.webp"
            altImage="Górka KAUNERTAL & PITZTAL we Austrii"
            title="Region narciarski: KAUNERTAL & PITZTAL, Austria"
            srcFlagImage="/images/trips/flag/austria-flag.webp"
            altFlagImage="Flaga austriacka"
            dateOfTheTrip="30.01 – 06.02.2027"
            description="(I tydzień ferii mazowieckich)"
          />
        </TextBox>
        <TextBox>
          <h2>
            Rodzinny wyjazd narciarski – All Inclusive dla dzieci, odpoczynek
            dla rodziców!
          </h2>

          <h2>O WYJEŹDZIE</h2>

          <p>
            Zapraszamy na rodzinny wyjazd narciarski do Austrii, w malownicze
            okolice lodowców Kaunertal i Pitztal. Ośrodki narciarskie położone
            są na wysokości od 2150 do 3440 m n.p.m., co zapewnia bardzo dobre
            warunki narciarskie i długi sezon zimowy. To propozycja zarówno dla
            rodzin z dziećmi, jak i dorosłych miłośników narciarstwa. Dzieci
            mogą korzystać z animacji i zajęć, a rodzice cieszyć się jazdą na
            nartach i odpoczynkiem.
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
                src="/images/trips/2027/austria/hotel-kaunertal&pitztal.webp"
                alt={"Hotel TIA SMART *** – Kaunertal, Austria"}
              />
              <h6>Lokalizacja</h6>

              <p>Zakwaterowani będziemy w: </p>
              <h6>
                Hotel TIA SMART *** – Kaunertal, Austria{" "}
                <a
                  href="https://www.urlaub-kaunertal.at/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  link <ExternalLink size={15} strokeWidth={1} />
                </a>
              </h6>
              <p>Nowoczesny hotel położony w malowniczej dolinie Kaunertal.</p>
              <br />
              <p>Do dyspozycji gości:</p>
              <ul>
                <li>pokoje rodzinne</li>
                <li>strefa wellness z sauną</li>
                <li>bezprzewodowy internet</li>
                <li>przechowalnia sprzętu narciarskiego</li>
                <li>parking przed hotelem</li>
                <li>
                  W pobliżu hotelu znajduje się kryty basen Quellalpin w
                  miejscowości Feichten (około 450 m).
                </li>
              </ul>
            </CategoryDescription>
          </CategoryBox>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <CircleDollarSign size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="CENY WYJAZDU">
              <div>
                <ul>
                  <li>
                    Osoba dorosła: <b>5 650 zł</b>
                  </li>
                  <li>
                    Młodzież 2007–2011: <b>4 790 zł</b>
                  </li>
                  <li>
                    Dzieci 2012–2017: <b>3 030 zł</b>
                  </li>
                  <li>
                    Dziecko 2018: <b>2 830 zł</b>
                  </li>
                  <li>
                    Dziecko 2019–2021: <b>2 070 zł</b>
                  </li>
                  <li>
                    Dziecko do 6 lat: <b>1 430 zł</b>
                  </li>
                </ul>
                <h6>CENA ZAWIERA: </h6>
                <br />
                <ul>
                  <li>
                    <b>Gwarancję śniegu!</b>
                  </li>
                  <li>7 noclegów w pokojach rodzinnych</li>
                  <li>Śniadania i obiadokolacje</li>
                  <li>
                    6-dniowy skipass obejmujący:
                    <ul>
                      <li>Kaunertal Glacier</li>
                      <li>Winterberg Fendels</li>
                      <li>Rifflsee</li>
                      <li>Pitztal Glacier</li>
                    </ul>
                  </li>

                  <li>Dostęp do strefy wellness z sauną</li>
                  <li>Animacje dla dzieci w hotelu</li>
                  <li>Mini Club dla dzieci</li>
                  <li>Zawody narciarskie z nagrodami</li>
                  <li>Gadżety dla dzieci</li>
                  <li>Przechowalnię sprzętu narciarskiego</li>
                  <li>Parking przed hotelem</li>
                  <li>Opiekę rezydenta</li>
                  <li>Ubezpieczenie NNW, KL i OC</li>
                  <li>Składki TFG i TFP</li>
                </ul>
                <p>
                  <br />
                  <b>Możliwość płatności w ratach.</b>
                </p>

                <h6>CENA NIE ZAWIERA: </h6>
                <br />
                <ul>
                  <li>Szkolenia narciarskiego</li>
                  <li>
                    Podatku lokalnego: 3,50 EUR/os./dzień dla osób powyżej 15
                    lat
                  </li>
                </ul>
              </div>
            </CategoryDescription>
          </CategoryBox>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <CircleDollarSign size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="SZKOLENIA NARCIARSKIE – CENY DODATKOWE">
              <div>
                <ul>
                  <li>
                    Dorośli (grupa 5–7 osób): <b>420 EUR</b>
                  </li>
                  <li>
                    Dzieci i młodzież (grupa 5–7 osób): <b>420 EUR</b>
                  </li>
                  <li>
                    Narciarskie przedszkole (4 osoby): <b>525 EUR</b>
                  </li>
                  <li>
                    Szkolenie w grupie 3-osobowej: <b>700 EUR</b>
                  </li>
                  <li>
                    Szkolenie w grupie 2-osobowej: <b>1050 EUR</b>
                  </li>
                </ul>
                <h6>Szkolenie indywidualne: </h6>
                <br />
                <ul>
                  <li>1 osoba – 80 EUR/godz.</li>
                  <li>2 osoby – 100 EUR/godz.</li>
                  <li>3 osoby – 120 EUR/godz.</li>
                </ul>
              </div>
            </CategoryDescription>
          </CategoryBox>
          <CategoryBox classNames={"offer-box-full"}>
            <CategoryIcon>
              <AlarmClock size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="RAMOWY PLAN DNIA">
              <div>
                <ul>
                  <li>
                    07:30 – 10:00: <b>Śniadanie</b>
                  </li>
                  <li>
                    10:30 – 13:30: <b>Szkolenie narciarskie</b>
                  </li>
                  <li>
                    13:30 – 14:30: <b>Przerwa na lunch</b>
                  </li>
                  <li>
                    14:30 – 16:00: <b>Szkolenie narciarskie</b>
                  </li>
                  <li>
                    17:00 – 18:30: <b>Zajęcia popołudniowe z instruktorami</b>
                  </li>
                  <li>
                    18:30 – 20:00: <b>Obiadokolacja</b>
                  </li>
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
