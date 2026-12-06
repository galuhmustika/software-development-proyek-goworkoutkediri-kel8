import NavigasiBar from "../components/NavigasiBar";
import Footer from "../components/Footer";

import DetailProgram from "../components/DetailProgram";
import DetailTrainer from "../components/DetailTrainer";
import ProfilOwner from "../components/ProfilOwner";
import CTASection from "../components/CTA";

function ProgramPelanggan() {
  return (
    <>
      <NavigasiBar />

      <div className="min-h-screen bg-[#0D0D0D] text-white">
        <main>
          {/* HEADER */}
          <section className="relative overflow-hidden bg-[#0D0D0D] px-6 pb-6 pt-20 md:pb-8 md:pt-24">

            {/* AKSEN  */}
            <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-fit-red/10 blur-[100px]" />

            <div className="relative mx-auto max-w-6xl">

              {/* LABEL */}
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-fit-red" />

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-fit-red">
                  GO WORKOUT KEDIRI
                </p>
              </div>

              {/* JUDUL */}
              <div className="max-w-4xl">
                <h1 className="text-5xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                  TRAIN
                  <span className="block text-fit-red">
                    YOUR WAY
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-sm leading-relaxed text-gray-soft md:text-base">
                  Temukan program latihan yang sesuai dengan kebutuhanmu,
                  kenali tim trainer profesional kami, dan mulai perjalanan
                  menuju hidup yang lebih sehat bersama Go Work Out Kediri.
                </p>
              </div>

              {/* AKSEN BAWAH */}
              <div className="mt-10 flex items-center gap-4">
                <div className="h-1 w-16 rounded-full bg-fit-red" />
                <div className="h-1 w-8 rounded-full bg-white/20" />
                <div className="h-1 w-3 rounded-full bg-white/10" />
              </div>

            </div>
          </section>

          {/* DETAIL PROGRAM WORKOUT */}
          <DetailProgram />

          {/* DAFTAR TRAINER */}
          <DetailTrainer />

          {/* PROFIL OWNER */}
          <ProfilOwner />

          {/* CALL TO ACTION */}
          <CTASection />
        </main>

        {/* FOOTER */}
        <Footer />
      </div>
    </>
  );
}

export default ProgramPelanggan;
