import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Navbar from "@/components/Navbar";
import HeroBackgroundSlider from "@/components/HeroBackgroundSlider";
import logoThefork from "../../../images/logoThefork.png";
import heroImage from "../../../images/bc-hero.webp";
import esterno3 from "../../../images/esterno3.jpg";
import interno3 from "../../../images/interno3.jpg";
import palioImage from "../../../images/palio.jpg";

export default function ContattiPage() {
  return (
    <div className="min-h-screen bg-[#f8faf7] text-[#1c2019]">
      <Navbar />
      <main>
        <section className="relative min-h-[75vh] sm:min-h-[80vh]">
          <HeroBackgroundSlider images={[heroImage, esterno3, interno3, palioImage]} intervalMs={5200} />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative mx-auto flex min-h-[75vh] max-w-6xl items-center justify-center px-4 pt-24 pb-16 text-center sm:min-h-[80vh] sm:px-6 lg:px-8">
            <div className="max-w-4xl text-white">
              <p className="mb-4 inline-flex rounded-full bg-[rgba(158,176,145,0.28)] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#dce8d4]">
                Informazioni utili
              </p>
              <h1 className="mb-4 text-4xl sm:text-5xl lg:text-6xl">Contatti</h1>
              <p className="mx-auto text-white/90">
                Osteria del Bastian Contrario, nel cuore di Lucca. Siamo disponibili per informazioni,
                prenotazioni telefoniche e prenotazioni online.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <Reveal>
              <div>
                <iframe
                  title="Mappa Osteria del Bastian Contrario"
                  src="https://www.google.com/maps?q=Via%20San%20Paolino%2090%20Lucca&output=embed"
                  width="100%"
                  height="480"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                />
                <p className="mt-4 text-sm font-medium text-[#405136]">
                  Via San Paolino 90, 55100 Lucca (LU)
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-[#becab4] bg-white p-8">
                <h2 className="mb-6 text-3xl text-[#2f4423]">Osteria del Bastian Contrario</h2>
                <div className="space-y-4 text-[#36412f]">
                  <p>
                    <span className="font-semibold text-[#2d3f22]">Telefono:</span> 0583.082992
                  </p>
                  <p>
                    <span className="font-semibold text-[#2d3f22]">E-mail:</span>{" "}
                    <a className="underline underline-offset-4" href="mailto:info@bastiancontrariosteria.it">
                      info@bastiancontrariosteria.it
                    </a>
                  </p>
                </div>

                <h3 className="mt-8 mb-4 text-2xl text-[#2f4423]">Come arrivare</h3>
                <div className="space-y-3 text-sm leading-relaxed text-[#405136]">
                  <p>
                    L&apos;Osteria del Bastian Contrario si trova entrando dentro le mura di Lucca da
                    Porta S. Anna.
                  </p>
                  <p>
                    Attraversare Piazzale Verdi e sulla sinistra immettersi in via San Paolino.
                  </p>
                  <p>
                    Dopo poche decine di metri il locale e a sinistra della piazzetta al numero 90.
                  </p>
                  <p>
                    Il locale si raggiunge solo a piedi lasciando la macchina in Piazzale Verdi.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#2f4423] py-16 text-white">
          <Reveal>
            <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
              <p className="mb-3 text-sm font-semibold tracking-[0.2em] uppercase text-[#becab4]">
                Prenota il tuo tavolo
              </p>
              <h2 className="mb-4 text-3xl sm:text-4xl">Contattaci ora</h2>
              <p className="mx-auto max-w-3xl text-white/90">
                Per un tavolo in centro a Lucca ti consigliamo di prenotare in anticipo, soprattutto
                nei periodi di eventi.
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
            <h3 className="mb-3 text-xl">Pagine</h3>
            <Link className="block text-sm text-white/85 transition-opacity hover:opacity-75" href="/">
              Home
            </Link>
            <Link
              className="block text-sm text-white/85 transition-opacity hover:opacity-75"
              href="/prodotti-tipici"
            >
              Prodotti tipici
            </Link>
            <Link
              className="block text-sm text-white/85 transition-opacity hover:opacity-75"
              href="/eventi"
            >
              Eventi
            </Link>
            <Link
              className="block text-sm text-white/85 transition-opacity hover:opacity-75"
              href="/contatti"
            >
              Contatti
            </Link>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-white/70">
          © {new Date().getFullYear()} Osteria Bastian Contrario. Tutti i diritti riservati.
        </p>
      </footer>
    </div>
  );
}
