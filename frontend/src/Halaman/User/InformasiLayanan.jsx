
import NavigasiBar from '../../components/NavigasiBar'
import Footer from '../../components/Footer'

import HeaderInformasi from '../../components/InfoLayanan/HeaderInformasi'
import AreaLayanan from '../../components/InfoLayanan/AreaLayanan'
import JamLayanan from '../../components/InfoLayanan/JamLayanan'
import LokasiKantor from '../../components/InfoLayanan/LokasiKantor'
import BiayaTransportasi from '../../components/InfoLayanan/BiayaTransportasi'
import MetodePembayaran from '../../components/InfoLayanan/MetodePembayaran'
import KetentuanLayanan from '../../components/InfoLayanan/KetentuanLayanan'

import DetailProgram from '../../components/Program/DetailProgram'
import Carabooking from '../../components/Beranda/Carabooking'
import CTA from '../../components/CTA'

function InformasiLayanan() {
  return (
    <>
      <NavigasiBar />

      <main className="min-h-screen bg-[#0D0D0D] text-white">

        <HeaderInformasi />

        <AreaLayanan />

        <JamLayanan />

        <LokasiKantor />

        <DetailProgram />

        <BiayaTransportasi />

        <Carabooking />

        <MetodePembayaran />

        <KetentuanLayanan />

        <CTA />

      </main>

      <Footer />
    </>
  )
}

export default InformasiLayanan
