import Image, { StaticImageData } from "next/image";
import Reveal from "@/components/Reveal";
import Navbar from "@/components/Navbar";
import HeroBackgroundSlider from "@/components/HeroBackgroundSlider";
import logoThefork from "../../../images/logoThefork.png";
import aringaImage from "../../../images/prodottiTipici/aringa.jpg";
import castagnaccioImage from "../../../images/prodottiTipici/castagnaccio.jpg";
import castagneImage from "../../../images/prodottiTipici/castagne.jpg";
import cavoloNeroImage from "../../../images/prodottiTipici/cavolonero.jpg";
import fagioliniImage from "../../../images/prodottiTipici/fagiolini.jpg";
import fagioliStortiniImage from "../../../images/prodottiTipici/fagiolistortini.jpg";
import farinaCastagneImage from "../../../images/prodottiTipici/farinacastagne.jpg";
import formaggiImage from "../../../images/prodottiTipici/formaggi.jpg";
import mallegatoImage from "../../../images/prodottiTipici/mallegato.jpg";
import neccioImage from "../../../images/prodottiTipici/neccio.jpg";
import olioImage from "../../../images/prodottiTipici/olio.jpg";
import polentaImage from "../../../images/prodottiTipici/polenta.jpg";
import tortaBecchi1Image from "../../../images/prodottiTipici/tortabecchi1.jpg";
import tortaBecchi2Image from "../../../images/prodottiTipici/tortabecchi2.jpg";
import tortaBecchi3Image from "../../../images/prodottiTipici/tortabecchi3.jpg";
import trippaImage from "../../../images/prodottiTipici/trippa.jpg";
import vinoImage from "../../../images/prodottiTipici/vino.jpg";
import zuppaFrantoianaImage from "../../../images/prodottiTipici/zuppafrantoiana.jpg";

type ProductItem = {
  title: string;
  description: string;
  image: StaticImageData;
};

type ProductSection = {
  title: string;
  subtitle: string;
  items: ProductItem[];
};

export default function ProdottiTipiciPage() {
  const sections: ProductSection[] = [
    {
      title: "Piatti della tradizione contadina",
      subtitle:
        "Mangiari lucchesi di una volta: sapori poveri ma genuini, nati dal territorio e dalla stagionalita.",
      items: [
        {
          title: "Zuppa frantoiana",
          description:
            "Piatto tipico su base di fagioli e cavolo nero. Con la farina gialla di mais al posto del pane si trasforma nella farinata.",
          image: zuppaFrantoianaImage,
        },
        {
          title: "Polenta",
          description:
            "Alimento frequente nella cucina contadina, perfetto con sughi in umido come coniglio e cacciagione.",
          image: polentaImage,
        },
        {
          title: "Aringa, baccala e stoccafisso",
          description:
            "Prodotti storicamente diffusi per facilita di conservazione e commercio, ottimi lessi, in umido o con olio nuovo.",
          image: aringaImage,
        },
        {
          title: "Trippa",
          description:
            "Le frattaglie, un tempo considerate scarti, sono diventate nel tempo una vera prelibatezza popolare.",
          image: trippaImage,
        },
      ],
    },
    {
      title: "Dolci lucchesi e cultura della castagna",
      subtitle:
        "Ricette e prodotti antichi che raccontano la tradizione dolciaria e montana della provincia di Lucca.",
      items: [
        {
          title: "Torta coi becchi",
          description:
            "Storico dolce lucchese al cioccolato, disponibile anche in varianti alle verdure o con amaretti.",
          image: tortaBecchi1Image,
        },
        {
          title: "Buccellato e pasimata",
          description:
            "Il famoso buccellato citato nelle carte storiche e la pasimata, pane all'anice tipico del periodo pasquale.",
          image: tortaBecchi2Image,
        },
        {
          title: "Castagnaccio",
          description: "Dolce rustico a base di farina di castagne, tra i simboli della cucina povera toscana.",
          image: castagnaccioImage,
        },
        {
          title: "Farina di castagne",
          description:
            "Ingrediente prezioso della tradizione locale, base di molte preparazioni dolci e salate.",
          image: farinaCastagneImage,
        },
        {
          title: "Neccio con ricotta",
          description:
            "Cialda di farina di castagne servita con ricotta, semplice e genuina, ancora molto amata.",
          image: neccioImage,
        },
        {
          title: "Castagne e derivati",
          description:
            "Prodotti tipici autunnali che hanno nutrito generazioni, oggi ancora protagonisti nelle cucine locali.",
          image: castagneImage,
        },
      ],
    },
    {
      title: "Ingredienti simbolo del territorio",
      subtitle:
        "Prodotti identitari che definiscono la cucina lucchese e la rendono autentica in ogni stagione.",
      items: [
        {
          title: "Cavolo nero",
          description: "L'essenza della cucina toscana, dal sapore caratteristico e fondamentale nelle zuppe.",
          image: cavoloNeroImage,
        },
        {
          title: "Fagioli stortini",
          description:
            "In umido diventano un ottimo piatto unico, spesso accompagnati da spezzatino di manzo e vino rosso.",
          image: fagioliStortiniImage,
        },
        {
          title: "Fagiolini a stringa",
          description:
            "Lessi, in umido o usati come sugo con macinato per la pasta: una vera prelibatezza locale.",
          image: fagioliniImage,
        },
        {
          title: "Olio",
          description:
            "Tradizione antica che ha plasmato il territorio con terrazzamenti e oli profumati a bassa acidita.",
          image: olioImage,
        },
        {
          title: "Vino",
          description:
            "Le colline di Lucca offrono vigne ben esposte che producono vini pregiati, ideali in abbinamento ai piatti tradizionali.",
          image: vinoImage,
        },
        {
          title: "Formaggi",
          description:
            "Pecorino e ricotta sono tra i formaggi piu diffusi della tradizione locale, ancora oggi protagonisti in tavola.",
          image: formaggiImage,
        },
      ],
    },
    {
      title: "Norcineria e sapori storici",
      subtitle:
        "Quando il maiale era il principe della tavola, la conservazione artigianale dava vita a sapori unici.",
      items: [
        {
          title: "Mallegato o biroldo",
          description:
            "Prodotto tipico della cultura contadina, nato dalla necessita di conservare la carne in assenza di frigorifero.",
          image: mallegatoImage,
        },
        {
          title: "Tradizione dolciaria lucchese",
          description:
            "Un richiamo ai dolci della memoria: torta coi becchi, buccellato e ricette antiche ancora presenti in cucina.",
          image: tortaBecchi3Image,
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
            images={[polentaImage, farinaCastagneImage, cavoloNeroImage, trippaImage]}
            intervalMs={5200}
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative mx-auto flex min-h-[75vh] max-w-6xl items-center justify-center px-4 pt-24 pb-16 text-center sm:min-h-[80vh] sm:px-6 lg:px-8">
            <div className="max-w-4xl text-white">
              <p className="mb-4 inline-flex rounded-full bg-[rgba(158,176,145,0.28)] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#dce8d4]">
                Tradizione lucchese
              </p>
              <h1 className="mb-4 text-4xl sm:text-5xl lg:text-6xl">Prodotti tipici</h1>
              <p className="mx-auto text-white/90">
                Mangiari lucchesi di una volta: alimenti poveri ma genuini e ricchi di nutrienti. Una
                tradizione fatta di ricette autentiche, alcune ancora presenti nelle cucine dei
                ristoranti e nei mercati locali.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl bg-white p-7">
              <p className="leading-relaxed text-[#36412f]">
                La tradizione e fatta di moltissimi piatti poveri: alcuni oggi si trovano solo in
                qualche sagra, come rane, chiocciole, anguille e cacciagione. L&apos;abbondanza di prodotti
                commerciali ha fatto perdere alcuni sapori genuini, ma vale la pena riscoprire cio che
                ancora si puo trovare in commercio e nelle cucine dei ristoranti locali.
              </p>
            </div>
          </Reveal>
        </section>

        {sections.map((section, sectionIndex) => (
          <section
            key={section.title}
            className={sectionIndex % 2 === 0 ? "bg-[#becab4]/35 py-14" : "py-14"}
          >
            <Reveal>
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <h2 className="mb-3 text-3xl text-[#2f4423] sm:text-4xl">{section.title}</h2>
                <p className="mb-8 max-w-3xl text-[#405136]">{section.subtitle}</p>
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {section.items.map((item) => (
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

        <section className="bg-[#2f4423] py-16 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="mb-3 text-sm font-semibold tracking-[0.2em] uppercase text-[#becab4]">
              Prenota il tuo tavolo
            </p>
            <h2 className="mb-4 text-3xl sm:text-4xl">Vivi i sapori autentici di Lucca</h2>
            <p className="mx-auto max-w-3xl text-white/90">
              Dalla cucina contadina ai prodotti storici del territorio, prenota ora e scopri la
              tradizione lucchese in osteria.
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
