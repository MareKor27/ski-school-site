import {
  CircleDollarSign,
  Hotel,
  Utensils,
  UserStar,
  Ticket,
  Umbrella,
  MapPinHouse,
  Phone,
  Link as LinkIcon,
  AtSign,
  Globe,
  ExternalLink,
} from "lucide-react";

import { Helmet } from "react-helmet-async";
import { Breadcrums } from "~/components/breadcrumbs/Breadcrumbs";
import { Contener } from "~/components/contener/Contener";
import { Content } from "~/components/content/Content";
import style from "~/components/content/Content.module.scss";
import { TextBox } from "~/components/textbox/TextBox";
import { useCanonicalLink } from "~/hooks/useCanonicalLink";
import useStyles from "~/hooks/useStyle";
import { Gallery } from "~/components/gallery/Gallery";
import { Link } from "react-router-dom";
import { OfferIntroImage } from "~/features/app/components/offerIntroImage/OfferIntroImage";
import {
  CategoryBoxesContener,
  CategoryBox,
  CategoryDescription,
  CategoryIcon,
  SitnLogos,
} from "~/features/app/components/offerBoxCategoryInformation/OfferBoxCategoryInformation";

export function WinterTripToItaly2027View() {
  const s = useStyles(style);
  const canonicalUrl = useCanonicalLink();
  return (
    <Contener className="body-arranged-md">
      <Helmet>
        <title>
          Zorganizowany wyjazd do Włoch RAVASCLETTO / ZONCOLAN - FigowSki
        </title>
        <meta
          name="description"
          content="Zorganizowany wyjazd do Włoch RAVASCLETTO / ZONCOLAN wraz z FigowSki Sport - zapraszamy do zapoznania się z ofertą!"
        />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Content className={"content"}>
        <Breadcrums
          namePage={"Zima-Oferta 26/27 / Włochy 2027 (RAVASCLETTO/ZONCOLAN)"}
        />
        <TextBox>
          <h1>Oferta Zima 2027 we Włoszech</h1>
          <OfferIntroImage
            srcImage="/images/trips/2026/winter/ravascletto_zoncolan/ravascletto_zoncolan1.webp"
            altImage="Górka Ravascletto Zoncolan we Włoszech"
            title="Region narciarski: RAVASCLETTO / ZONCOLAN"
            srcFlagImage="/images/trips/flag/italy-flag.webp"
            altFlagImage="Flaga włoch"
            dateOfTheTrip="30.01–06.02.2027"
            description="(I tydzień ferii mazowieckich)"
          />
        </TextBox>
        <CategoryBoxesContener>
          <CategoryBox>
            <CategoryIcon>
              <Hotel size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="HOTEL">
              <h6>
                HOTEL PARK OASI{" "}
                <a href="https://www.en.hotelparkoasi.it/">
                  link <ExternalLink size={15} strokeWidth={1} />
                </a>
              </h6>
              <h6> Położenie & styl</h6>
              <p>
                Hotel jest usytuowany w w północnych Włoszech w Alpach
                Karnickich w&nbsp;miejscowości Arta Terme. Kameralny obiekt
                restauracyjno-hotelowy, prowadzony przez rodzinę Löwenthal,
                oferuje piękne widoki na&nbsp;góry oraz spokojną, relaksującą
                atmosferę.
              </p>
              <h6>Pokoje</h6>
              <p>
                Pokoje rozmieszczone są na dwóch piętrach, z balkonami lub bez,
                i&nbsp;widokiem na lasy lub góry Carnia.
              </p>
              <h6>Restauracja & bar</h6>
              <p>
                Regionalna i autentyczna kuchnia oraz pyszne, włoskie dania.
                Przestronne wnętrze w rustykalnym stylu tworzy naturalny, górski
                klimat, który można podziwiać przez duże okna, siedząc wygodnie
                przy stoliku hotelowej restauracji.
              </p>
              <h6>Spa / wellness</h6>
              <p>
                Centrum spa hotelu oferuje saunę fińską i łaźnię turecką.
                Dodatkowo hotel wyposażony jest w&nbsp;jaccuzzi
                z&nbsp;hydromasażem w&nbsp;zewnętrznej części strefy spa.
              </p>
              <h6>Udogodnienia</h6>
              <p>
                Bezpłatne Wi‑Fi, parking przy hotelu, bar hotelowy, pralnia,
                taras ogrodowy, narciarnia, skibus spod hotelu
              </p>
              <h6>Idealny dla grupy znajomych</h6>
              <p>
                Idealny dla grupy zorganizowanej i&nbsp;rodzin z&nbsp;dziećmi
              </p>
              <h6>Dostępność zwierząt (pets allowed)</h6>
            </CategoryDescription>

            <CategoryIcon>
              <Utensils size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription title="Wyżywienie HB">
              <p>
                <h6>Śniadanie</h6> - kontynentalne, włoskie, bezglutenowe, w
                formie bufetu
              </p>
              <p>
                <h6>Obiadokolacja</h6> - dania kuchni regionalnej, włoskiej oraz
                międzynarodowej
              </p>
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox>
            <CategoryIcon>
              <UserStar size={30} strokeWidth={1} />
            </CategoryIcon>

            <CategoryDescription
              title="Szkolenie narciarskie 
z polskim instruktorem"
            >
              <ul>
                <li>
                  Istnieje możliwość umówienia lekcji z polskim instruktorem w
                  Stacji Narciarskiej Ravascletto/Zoncolan
                </li>
              </ul>

              <SitnLogos />
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox>
            <CategoryIcon>
              <Ticket size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="Skipass">
              <p>
                Pomożemy z wcześniejszą rezerwacją skipassów dla Ciebie lub
                Twojej rodziny. Jak to działa? Ustalamy przed Twoim wyjazdem ile
                i jaki rodzaj karnetu potrzebujesz, a po przyjeździe do hotelu
                czeka na Ciebie Twój zestaw karnetów gotowych do korzystania z
                wyciągów narciarskich.
              </p>
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox>
            <CategoryIcon>
              <CircleDollarSign size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="CENA">
              <div>
                <h6>👨 OSOBA DOROSŁA – 510 euro/pobyt</h6>
                <h6>🧒 DZIECKO w wieku:</h6>
                <p>0-3 lat: gratis</p>
                <p>3-7 lat: 290 euro/pobyt</p>
                <p>7-15 lat: 360 euro/pobyt</p>
                <p>14 lat i starsze: 510 euro/pobyt</p>
                <h6>CENA ZAWIERA: </h6>
                <ul>
                  <li>7 noclegów w hotelu</li>
                  <li>wyżywienie HB + woda i herbata do posiłków</li>
                  <li>opiekę organizatora na miejscu</li>
                  <li>korzystanie ze strefy wellness</li>
                  <li>podatek VAT</li>
                  <li>opłatę TFG/TFP</li>
                </ul>
                <h6>CENA NIE ZAWIERA: </h6>
                <ul>
                  <li>transportu na miejsce i powrót</li>
                  <li>skipassu (karnet narciarski)</li>
                  <li>szkolenia narciarskiego</li>
                  <li>napojów do obiadokolacji poza wodą i&nbsp;herbatą</li>
                  <li>lunchy na stoku</li>
                  <li>ubezpieczenia turystycznego i&nbsp;sportowego</li>
                  <li>podatku turystycznego (tourist tax)</li>
                </ul>
              </div>
              <div>
                <h6>DODATKOWE OPŁATY</h6>
                <p>🎫Skipass 6 dniowy</p>
                <p>
                  Ski Area Ravascletto / Zoncolan, Sella Nevea, Tarvisio,
                  Sappada, Forni di&nbsp;Sopra
                </p>
                <ul>
                  <li>BABY (2020-2024 i młodsi): gratis</li>
                  <li>KIDS (2008-2019): 66 euro</li>
                  <li>ADULT (2007-1963): 217 euro</li>
                  <li>SENIOR (1952-1962): 191 euro</li>
                  <li>SENIOR over ‘75 (1951): 60 euro</li>
                </ul>
                <h6>Lokalny „tourist tax”</h6>
                <ul>
                  <li>1 euro /osoba/doba (dla osób powyżej 12 lat)</li>
                </ul>
              </div>
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox>
            <CategoryIcon>
              <Umbrella size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="Ubezpieczenia">
              <p>
                🛡️Obowiązkowe: ubezpieczenie podróżne (KL + NNW + AS + OC +
                inne)
              </p>
              <p>
                🛡️Obligatoryjnie: możliwy zakup za naszym pośrednictwem
                ubezpieczenia podróżnego w wielu różnych wariantach -
                ubezpieczyciel Signal Iduna.
              </p>
              <p>
                🛡️Zalecane: karta EKUZ – Europejska Karta Ubezpieczenia
                Zdrowotnego (NFZ) <br />
                znacznie ułatwia korzystanie z publicznych placówek medycznych
                UE, w&nbsp;tym we Włoszech
              </p>
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox>
            <CategoryIcon>
              <LinkIcon size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="Linki">
              <ul>
                <li>
                  <a href="https://www.en.hotelparkoasi.it/" target="_blank">
                    Hotel <ExternalLink size={15} strokeWidth={1} />
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.turismofvg.it/en/ravascletto-zoncolan/ski-map-ravascletto-zoncolan"
                    target="_blank"
                  >
                    Mapa tras <ExternalLink size={15} strokeWidth={1} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ghcspa.com/termediarta/servizi/cure-termali"
                    target="_blank"
                  >
                    Baseny termalne <ExternalLink size={15} strokeWidth={1} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.google.com/maps/place/Hotel+Park+Oasi/@46.4811311,13.0157253,1044m/data=!3m2!1e3!5s0x477a1df7a341f869:0xa3e92389d2d33fc!4m9!3m8!1s0x477a1df7a28cb80f:0x9050b6481e73aaa!5m2!4m1!1i2!8m2!3d46.4811311!4d13.0183002!16s%2Fg%2F1tfnxf0j?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                  >
                    Pinezka <ExternalLink size={15} strokeWidth={1} />
                  </a>
                </li>
              </ul>
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox>
            <CategoryIcon>
              <MapPinHouse size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="Adres">
              <p> Hotel Park Oasi</p>
              <p> Viale delle Terme 15</p>
              <p> 33022 Arta Terme (Udine), Włochy</p>
            </CategoryDescription>
          </CategoryBox>

          <CategoryBox>
            <CategoryIcon>
              <Phone size={30} strokeWidth={1} />
            </CategoryIcon>
            <CategoryDescription title="Rezerwacja i kontakt">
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
        {/* <ContactForm /> */}
        <TextBox className={"text-center"}>
          <Gallery galeryName={"2026-winter-ravascletto-zoncolan"} />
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
