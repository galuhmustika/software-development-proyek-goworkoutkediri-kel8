
import { useEffect, useState } from 'react'
import api from '../../services/api'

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
  const [informasi, setInformasi] = useState({
    wilayahJangkauan: '',
    jamOperasional: [],
    metodePembayaran: [],
  })

  useEffect(() => {
    const ambilInformasi = async () => {
      try {
        const response = await api.get('/informasi-layanan')

        const data = response.data?.data || response.data || {}

        setInformasi({
          wilayahJangkauan: data.wilayah_jangkauan || '',
          jamOperasional: data.jam_operasional || [],
          metodePembayaran: data.metode_pembayaran || [],
        })
      } catch (error) {
        console.error(
          'Gagal mengambil informasi layanan:',
          error
        )
      }
    }

    ambilInformasi()
  }, [])

  return (
    <>
      <NavigasiBar />

      <main className="min-h-screen bg-[#0D0D0D] text-white">
        <HeaderInformasi />

        {/* AREA LAYANAN */}
        <AreaLayanan
          wilayahJangkauan={informasi.wilayahJangkauan}
        />

        {/* JAM OPERASIONAL */}
        <JamLayanan
          jamOperasional={informasi.jamOperasional}
        />

        {/* LOKASI KANTOR - TETAP MENGGUNAKAN DATA BAWAAN */}
        <LokasiKantor />

        <DetailProgram />

        {/* BIAYA TRANSPORTASI */}
        <BiayaTransportasi />

        <Carabooking />

        {/* METODE PEMBAYARAN */}
        <MetodePembayaran
          metodePembayaran={informasi.metodePembayaran}
        />

        <KetentuanLayanan />

        <CTA />
      </main>

      <Footer />
    </>
  )
}

export default InformasiLayanan
