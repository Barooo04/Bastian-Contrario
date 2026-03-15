import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Navbar from "@/components/Navbar";
import HeroBackgroundSlider from "@/components/HeroBackgroundSlider";
import verdeMuraImage from "../../../images/verdemura.jpg";
import santaGemmaImage from "../../../images/santagemma.jpg";
import palioImage from "../../../images/palio.jpg";
import summerFestivalImage from "../../../images/summerfestival.jpg";
import sagreFesteImage from "../../../images/sagrefeste.jpg";
import settembreImage from "../../../images/lucca-comics2.jpg";
import murabiliaImage from "../../../images/murabilia.jpg";
import santaCroceImage from "../../../images/santacroce.jpg";
import lunaParkImage from "../../../images/lunapark.jpg";
import comicsImage from "../../../images/lucca-comics1.jpg";

export default function EventiPage() {
  const seasonalEvents = [
    {
      season: "Primavera",
      items: [
        {
          title: "VerdeMura",
          description:
            "VerdeMura, mostra mercato del giardinaggio e del vivere all'aria aperta, torna ogni anno nelle prime domeniche di aprile tra i baluardi Santa Croce, Porta San Donato e aree storiche di Lucca.",
          image: verdeMuraImage,
        },
        {
          title: "Santa Gemma Galgani",
          description:
            "Santa Gemma e la patrona di Lucca. La ricorrenza si celebra il 16 maggio e rappresenta un momento molto sentito dalla citta.",
          image: santaGemmaImage,
        },
      ],
    },
    {
      season: "Estate",
      items: [
        {
          title: "Palio di San Paolino",
          description:
            "Figuranti in abiti medioevali si sfidano a colpi di balestra, dando vita a uno degli appuntamenti storici piu caratteristici dell'estate lucchese.",
          image: palioImage,
        },
        {
          title: "Summer Festival",
          description:
            "Da anni Lucca e al centro della musica internazionale, con concerti che richiamano migliaia di fan in uno scenario unico circondato dalle mura storiche.",
          image: summerFestivalImage,
        },
        {
          title: "Sagre e feste",
          description:
            "Decine di eventi eno-gastronomici caratterizzano il periodo estivo: ogni occasione e perfetta per vivere una grande sagra con musica dal vivo e convivialita.",
          image: sagreFesteImage,
        },
      ],
    },
    {
      season: "Autunno e inverno",
      items: [
        {
          title: "Settembre lucchese",
          description:
            "Un periodo ricco di appuntamenti tradizionali che raccontano la storia cittadina e animano il centro con eventi religiosi, culturali e popolari.",
          image: settembreImage,
        },
        {
          title: "Murabilia",
          description:
            "Mostra mercato del giardinaggio di qualita, tra le piu importanti d'Italia. Si svolge nel primo weekend di settembre su baluardi, orto botanico e sotterranei delle mura.",
          image: murabiliaImage,
        },
        {
          title: "Santa Croce",
          description:
            "La processione con la luminara e il culmine del settembre lucchese: si celebra il Volto Santo tra tradizione, fuochi e appuntamenti storici cittadini.",
          image: santaCroceImage,
        },
        {
          title: "Luna Park",
          description:
            "A settembre la festa e al borgo: i bambini gioiscono tra mille luci e giostre, mentre i grandi riscoprono il piacere dell'evento in piazza.",
          image: lunaParkImage,
        },
        {
          title: "Comics and Games",
          description:
            "Lucca Comics and Games e un evento internazionale che coinvolge tutta la citta, trasformandola in un mondo di fantasia con un'organizzazione straordinaria.",
          image: comicsImage,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8faf7] text-[#1c2019]">
      <Navbar />
      <main>
        <section className="relative min-h-[75vh] sm:min-h-[80vh]">
          <HeroBackgroundSlider
            images={[settembreImage, summerFestivalImage, comicsImage, sagreFesteImage]}
            intervalMs={5200}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative mx-auto flex min-h-[75vh] max-w-6xl items-center justify-center px-4 pt-24 pb-16 text-center sm:min-h-[80vh] sm:px-6 lg:px-8">
            <div className="max-w-4xl text-white">
              <p className="mb-4 inline-flex rounded-full bg-[rgba(158,176,145,0.28)] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#dce8d4]">
                Lucca tutto l&apos;anno
              </p>
              <h1 className="mb-3 text-4xl sm:text-5xl lg:text-6xl">Eventi e ricorrenze a Lucca</h1>
              <p className="mx-auto text-white/90">
                Lucca si puo visitare tutto l&apos;anno. Ci sono eventi che si caratterizzano per la
                continuita e il riconoscimento a livello internazionale, occasione ideale per venire a
                conoscerla. Fuori da questo periodo ci si puo prendere il tempo per una visita ai musei
                e una passeggiata sulle mura storiche. Anche il territorio circostante e ricco di
                curiosita e luoghi da visitare.
              </p>
            </div>
          </div>
        </section>

        {seasonalEvents.map((seasonBlock, seasonIndex) => (
          <section
            key={seasonBlock.season}
            className={seasonIndex % 2 === 0 ? "bg-[#becab4]/35 py-14" : "py-14"}
          >
            <Reveal>
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <h2 className="mb-8 text-3xl text-[#2f4423] sm:text-4xl">{seasonBlock.season}</h2>
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {seasonBlock.items.map((item) => (
                    <article
                      key={item.title}
                      className="overflow-hidden rounded-3xl border border-[#becab4] bg-[#f8faf7] shadow-sm"
                    >
                      <div className="relative min-h-[150px] sm:min-h-[240px]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                      </div>
                      <div className="p-4 sm:p-7">
                        <h3 className="mb-2 text-xl text-[#2d3f22] sm:mb-3 sm:text-3xl">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-[#405136] sm:text-base">{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        ))}

        <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl text-[#2f4423] sm:text-4xl">Programma la tua visita</h2>
          <p className="mx-auto mb-7 max-w-3xl text-[#405136]">
            Durante gli eventi piu richiesti e consigliata la prenotazione anticipata del tavolo.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="tel:0583082992" className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">
              Chiama e prenota
            </a>
            <Link href="/" className="btn-outline rounded-full px-6 py-3 text-sm font-semibold">
              Torna alla Home
            </Link>
          </div>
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
