import NavigasiBar from '../../components/NavigasiBar'
import Footer from '../../components/Footer'
import CTASection from '../../components/CTA'

import HeaderProgram from '../../components/Program/HeaderProgram'
import DetailProgram from '../../components/Program/DetailProgram'
import DetailTrainer from '../../components/Program/DetailTrainer'
import ProfilOwner from '../../components/Program/ProfilOwner'

function ProgramPelanggan() {
  return (
    <>
      <NavigasiBar />

      <div className="min-h-screen bg-[#0D0D0D] text-white">
        <main>
          {/* HEADER */}
          <HeaderProgram />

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
  )
}

export default ProgramPelanggan
