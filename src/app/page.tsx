import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import GalleryMosaic from "@/components/GalleryMosaic";
import HeroBackgroundSlider from "@/components/HeroBackgroundSlider";
import InfiniteDishRows from "@/components/InfiniteDishRows";
import ReviewsSlider from "@/components/ReviewsSlider";
import Reveal from "@/components/Reveal";
import { reviews } from "@/data/site-content";
import heroImage from "../../images/bc-hero.webp";
import esterno1 from "../../images/esterno1.jpg";
import esterno2 from "../../images/esterno2.jpg";
import esterno3 from "../../images/esterno3.jpg";
import interno1 from "../../images/interno1.jpg";
import interno2 from "../../images/interno2.jpg";
import interno3 from "../../images/interno3.jpg";
import interno4 from "../../images/interno4.jpg";
import piatto1 from "../../images/piatto1.jpg";
import piatto2 from "../../images/piatto2.jpg";
import piatto3 from "../../images/piatto3.jpg";
import piatto4 from "../../images/piatto4.jpg";
import piatto5 from "../../images/piatto5.jpg";
import piatto6 from "../../images/piatto6.jpg";
import piatto7 from "../../images/piatto7.jpg";
import piatto8 from "../../images/piatto8.jpg";
import piatto9 from "../../images/piatto9.jpg";
import piatto10 from "../../images/piatto10.jpg";
import chiSiamoImage from "../../images/chi-siamo.png";
import logoThefork from "../../images/logoThefork.png";
import luccaComics1 from "../../images/lucca-comics1.jpg";
import palioImage from "../../images/palio.jpg";
import summerFestival from "../../images/summerfestival.jpg";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Osteria Bastian Contrario",
  image:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  servesCuisine: ["Cucina Italiana", "Cucina Toscana", "Opzioni Vegetariane", "Opzioni Vegane"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Roma 123",
    addressLocality: "Citta",
    postalCode: "00000",
    addressCountry: "IT",
  },
  telephone: "+39 0123 456789",
  url: "https://www.bastiancontrariosteria.it",
  priceRange: "EUR 20-45",
};

export default function Home() {
  const piattiCards = [
    { title: "Primo piatto", image: piatto1 },
    { title: "Primo al tartufo", image: piatto2 },
    { title: "Primo al tartufo", image: piatto3 },
    { title: "Secondo piatto", image: piatto4 },
    { title: "Dolce", image: piatto5 },
    { title: "Tagliere", image: piatto6 },
    { title: "Secondo piatto", image: piatto7 },
    { title: "Tagliere", image: piatto8 },
    { title: "Primo piatto", image: piatto9 },
    { title: "Primo al tartufo", image: piatto10 },
  ];

  const galleryByCategory = {
    interni: [interno1, interno2, interno3, interno4],
    esterni: [esterno1, esterno2, esterno3],
    piatti: [piatto1, piatto2, piatto3, piatto4, piatto5, piatto6, piatto7, piatto8, piatto9, piatto10],
  } as const;

  return (
    <div id="top" className="bg-[#f8faf7] text-[#1c2019]">
      <Script
        id="restaurant-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Navbar />

      <main>
        <section className="relative min-h-[75vh] sm:min-h-[80vh]">
          <HeroBackgroundSlider
            images={[heroImage, esterno3, interno3, palioImage]}
            intervalMs={5200}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative mx-auto flex min-h-[75vh] max-w-6xl items-center px-4 pt-24 pb-16 sm:min-h-[80vh] sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl text-white">
              <p className="mb-4 inline-block w-fit max-w-max rounded-full bg-[rgba(158,176,145,0.28)] px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#dce8d4] sm:text-sm sm:tracking-[0.22em]">
                Tradizione italiana contemporanea
              </p>
              <h1 className="mb-6 text-4xl leading-tight font-semibold sm:text-5xl lg:text-6xl">
                Osteria Bastian Contrario
              </h1>
              <p className="mb-8 text-lg text-white/90 sm:text-xl">
                Tradizione, ingredienti locali e cucina autentica
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:0583082992"
                  className="btn-primary rounded-full px-6 py-3 text-base font-semibold"
                >
                  Prenota ora
                </a>
                <a
                  href="https://www.thefork.it/ristorante/osteria-del-bastian-contrario-r352449"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/70 bg-white px-5 py-2 text-sm font-semibold text-[#2f4423] transition-colors hover:bg-[#f2f2f2]"
                >
                  <Image src={logoThefork} alt="TheFork" width={84} height={20} />
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white">
                    %
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="chi-siamo" className="bg-[#becab4]/35 py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="text-center text-3xl text-[#2f4423] sm:text-4xl">Chi siamo</h2>
              <p className="mx-auto mt-4 max-w-3xl text-center text-[#405136]">
                Una storia di famiglia che dal 1946 accoglie ogni ospite con sapori autentici,
                ingredienti locali e un&apos;ospitalita genuina.
              </p>
            </Reveal>

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
              <Reveal>
                <div className="relative h-80 overflow-hidden rounded-2xl sm:h-[28rem]">
                  <Image src={chiSiamoImage} alt="Sala storica dell'Osteria Bastian Contrario" fill className="object-cover" />
                </div>
              </Reveal>
              <Reveal>
                <div className="p-2 sm:p-4">
                  <p className="mb-4 text-sm font-semibold tracking-[0.18em] uppercase text-[#617E4D]">
                    Identita e tradizione
                  </p>
                  <p className="text-base leading-relaxed text-[#36412f]">
                    Nel cuore della tradizione gastronomica italiana nasce l&apos;Osteria Bastian
                    Contrario, un luogo dove ogni piatto racconta una storia di territorio, stagionalita
                    e passione per la cucina autentica. L&apos;Osteria e una tradizione di Famiglia dal
                    1946 ed e inserita in un antico locale lucchese ristrutturato.
                  </p>
                  <a
                    href="tel:0583082992"
                    className="btn-primary mt-6 inline-flex rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    Chiama ora
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="menu" className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="mb-4 text-3xl text-[#2f4423] sm:text-4xl">I nostri piatti</h2>
              <p className="mb-10 max-w-2xl text-[#405136]">
                La nostra cucina valorizza i migliori Piatti della tradizione Toscana e le Specialita
                al Tartufo. Scopri pasta fresca fatta in casa, proposte di carne e pesce, ricette
                tipiche lucchesi e menu stagionali con ingredienti locali selezionati.
              </p>
            </Reveal>
          </div>
          <Reveal>
            <InfiniteDishRows items={piattiCards} />
          </Reveal>
        </section>

        <section id="prenota-subito" className="bg-[#2f4423] py-18 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal>
              <p className="mb-3 text-sm font-semibold tracking-[0.2em] uppercase text-[#becab4]">
                Prenota il tuo posto
              </p>
              <h2 className="mb-5 text-3xl text-white sm:text-4xl">
                Che aspettate ancora?
              </h2>
              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/90">
                Venite a sedervi e fatevi servire. Siamo aperti fino a tardi, ma per trovare il tavolo
                giusto e vivere la serata senza attese, e sempre meglio prenotare.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="tel:0583082992"
                  className="inline-flex rounded-full border border-white bg-white px-8 py-4 text-base font-semibold text-[#2f4423] transition-colors hover:bg-[#2f4423] hover:text-white"
                >
                  Chiama ora e prenota
                </a>
                <a
                  href="https://www.thefork.it/ristorante/osteria-del-bastian-contrario-r352449"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/70 bg-white px-8 py-4 text-base font-semibold text-[#2f4423] transition-colors hover:bg-[#f2f2f2]"
                >
                  <Image src={logoThefork} alt="TheFork" width={84} height={20} />
                  <span className="inline-flex items-center rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                    %
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="galleria" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-4 text-3xl text-[#2f4423] sm:text-4xl">Galleria</h2>
            <p className="mb-10 text-[#405136]">
              Un viaggio visivo dentro l&apos;Osteria Bastian Contrario: scorri gli ambienti, scopri
              l&apos;atmosfera del locale e lasciati ispirare dai nostri piatti della tradizione toscana
              e specialita al tartufo.
            </p>
          </Reveal>
          <Reveal>
            <GalleryMosaic images={galleryByCategory} />
          </Reveal>
        </section>

        <section id="eventi" className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="mb-4 text-3xl text-[#2f4423] sm:text-4xl">Eventi</h2>
              <p className="mb-8 max-w-3xl text-[#405136]">
                A Lucca ogni stagione ha i suoi appuntamenti iconici. Dalle grandi manifestazioni
                culturali agli eventi storici, vivi la citta e poi concediti una cena autentica in
                osteria.
              </p>
            </Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              <Reveal>
                <article className="overflow-hidden rounded-3xl border border-[#becab4] bg-[#f8faf7] shadow-sm">
                  <div className="grid gap-0">
                    <div className="relative min-h-[240px]">
                      <Image
                        src={luccaComics1}
                        alt="Atmosfera Lucca Comics and Games"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-7">
                      <p className="mb-3 inline-flex rounded-full bg-[rgba(191,41,41,0.18)] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#8f1f1f]">
                        Evento in evidenza
                      </p>
                      <h3 className="mb-3 text-3xl text-[#2d3f22]">Lucca Comics &amp; Games</h3>
                      <p className="leading-relaxed text-[#405136]">
                        Evento internazionale che trasforma la citta in un mondo di fantasia e cultura
                        pop, richiamando visitatori da tutta Europa.
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
              <Reveal>
                <article className="overflow-hidden rounded-3xl border border-[#becab4] bg-[#f8faf7] shadow-sm">
                  <div className="grid gap-0">
                    <div className="relative min-h-[240px]">
                      <Image
                        src={summerFestival}
                        alt="Concerti del Lucca Summer Festival"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-7">
                      <p className="mb-3 inline-flex rounded-full bg-[rgba(221,178,35,0.22)] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#7a5f00]">
                        Estate a Lucca
                      </p>
                      <h3 className="mb-3 text-3xl text-[#2d3f22]">Lucca Summer Festival</h3>
                      <p className="leading-relaxed text-[#405136]">
                        Grandi concerti internazionali in una cornice unica, tra mura storiche e
                        atmosfera suggestiva nel cuore della citta.
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>
            <Reveal>
              <div className="mt-8">
                <Link
                  href="/eventi"
                  className="btn-outline inline-flex rounded-full px-6 py-3 text-sm font-semibold"
                >
                  Scopri tutti gli eventi
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="recensioni" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-8 text-3xl text-[#2f4423] sm:text-4xl">Recensioni clienti</h2>
          </Reveal>
          <Reveal>
            <ReviewsSlider
              reviews={reviews}
              autoplayMs={5000}
              moreReviewsUrl="https://www.google.com/search?sca_esv=7fc71e99aac4e184&sxsrf=ANbL-n6afJZIbNfXRtYaBuMq4JevL-H_Xg:1773592414769&q=osteria+bastian+contrario&si=AL3DRZHrmvnFAVQPOO2Bzhf8AX9KZZ6raUI_dT7DG_z0kV2_x8P5nNY3gIxC8S6AIYYz8rSc6PAjSWLZa-LtSWgFwNu6-QHf7iaOTVMPeEKV72dOk2EcMQA%3D&uds=ALYpb_kgbr9WnQ7cqOGSWrVQwMIX0-7OdKqywkNQM8XHUtuYLF-ob6aZ-5PjK8Nl7pWwFtodtMNtHQMHB1B3gsLYJ6x_jefP89LD8CbJmSphlW8ssC6oS8rO65W_c8RtONcEiR6tXhhH&sa=X&ved=2ahUKEwiB9-7OqqKTAxXw3wIHHaAGB6EQ3PALegQIGRAE&biw=1470&bih=836&dpr=2"
            />
          </Reveal>
        </section>

      </main>

      <footer className="bg-[#1f2c18] py-10 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <h3 className="mb-3 text-xl">Osteria Bastian Contrario</h3>
            <p className="text-sm text-white/85">
              Tradizione, qualita e ospitalita per un&apos;esperienza gastronomica autentica.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-xl">Contatti</h3>
            <p className="text-sm text-white/85">0583.082992</p>
            <p className="text-sm text-white/85">info@bastiancontrariosteria.it</p>
            <p className="text-sm text-white/85">Via San Paolino 90, 55100 Lucca (LU)</p>
          </div>
          <div>
            <h3 className="mb-3 text-xl">Social</h3>
            <a
              className="block text-sm text-white/85 transition-opacity hover:opacity-75"
              href="/contatti"
            >
              Contatti
            </a>
            <a
              className="block text-sm text-white/85 transition-opacity hover:opacity-75"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="block text-sm text-white/85 transition-opacity hover:opacity-75"
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-white/70">
          © {new Date().getFullYear()} Osteria Bastian Contrario. Tutti i diritti riservati.
        </p>
      </footer>
    </div>
  );
}
