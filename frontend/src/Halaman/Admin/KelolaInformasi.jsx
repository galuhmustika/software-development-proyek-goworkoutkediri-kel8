
import { useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

import FormAreaLayanan from '../../components/KelolaInformasi/FormAreaLayanan'
import FormJamOperasional from '../../components/KelolaInformasi/FormJamOperasional'
import FormLokasiKantor from '../../components/KelolaInformasi/FormLokasiKantor'
import FormBiayaLayanan from '../../components/KelolaInformasi/FormBiayaLayanan'
import FormPembayaran from '../../components/KelolaInformasi/FormPembayaran'
import FormKetentuanKontak from '../../components/KelolaInformasi/FormKetentuanKontak'

const informasiAwal = {
  areaLayanan:
    'Go Workout Kediri menyediakan layanan home visit atau latihan di rumah pelanggan. Trainer akan datang langsung ke lokasi pelanggan sesuai jadwal booking.',

  jamLayanan: `07.00
08.00
09.00
10.00
11.00
19.30`,

  alamatKantor: '',
  linkLokasi: '',

  hargaPersonal: '25000',
  hargaGroup: '25000',
  biayaTransportasi: '5000',

  namaBank: 'BRI',
  nomorRekening: '',
  namaPemilikRekening: '',

  metodePembayaran:
    'Pembayaran dapat dilakukan melalui Cash, QRIS, atau Transfer Bank BRI.',

  whatsappAdmin: '6281234567890',

  langkahBooking: `1. Pilih program latihan dan pelatih.
2. Pilih tanggal serta jadwal latihan.
3. Lengkapi data pelanggan.
4. Periksa kembali detail booking.
5. Konfirmasi booking kepada admin melalui WhatsApp.`,

  ketentuan: `1. Pelanggan wajib mengisi data booking dengan benar.
2. Pelanggan diharapkan hadir sesuai jadwal yang telah disepakati.
3. Biaya transportasi dihitung berdasarkan jarak lokasi pelanggan.
4. Pembayaran dilakukan sesuai metode yang dipilih.
5. Perubahan jadwal dapat dikonfirmasikan kepada admin.`,
}

function KelolaInformasi() {
  const [informasi, setInformasi] = useState(informasiAwal)

  // ANIMASI KEMUNCULAN
  const animasiCard = (delay) => ({
    animationDelay: `${delay}ms`,
  })

  const cardAnimation =
    'animate-[fadeUp_0.5s_ease-out_both]'

  const handleChange = (namaField, nilai) => {
    setInformasi((prev) => ({
      ...prev,
      [namaField]: nilai,
    }))
  }

  return (
    <div className="min-h-screen min-w-0 space-y-6 text-white">

      {/* HEADER HALAMAN */}
      <div
        className={`${cardAnimation} mb-7 flex flex-wrap items-end justify-between gap-3`}
        style={animasiCard(0)}
      >
        <div>
          <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
            Kelola Informasi
          </h1>

          <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
            Atur informasi layanan yang ditampilkan pada halaman pelanggan.
          </p>
        </div>

        {/* TANGGAL */}
        <div className="page-date-enter flex items-center gap-2 rounded-xl border border-[#303030] bg-[#1A1A1A] px-4 py-2.5 text-xs text-[#B8B8B8] transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#20191A] hover:text-white">
          <FiCalendar size={14} />

          {new Date().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>

      {/* FORM INFORMASI LAYANAN */}
      <div className="space-y-6">

        <div
          className={cardAnimation}
          style={animasiCard(100)}
        >
          <FormAreaLayanan
            data={informasi}
            onChange={handleChange}
          />
        </div>

        <div
          className={cardAnimation}
          style={animasiCard(200)}
        >
          <FormJamOperasional
            data={informasi}
            onChange={handleChange}
          />
        </div>

        <div
          className={cardAnimation}
          style={animasiCard(300)}
        >
          <FormLokasiKantor
            data={informasi}
            onChange={handleChange}
          />
        </div>

        <div
          className={cardAnimation}
          style={animasiCard(400)}
        >
          <FormBiayaLayanan
            data={informasi}
            onChange={handleChange}
          />
        </div>

        <div
          className={cardAnimation}
          style={animasiCard(500)}
        >
          <FormPembayaran
            data={informasi}
            onChange={handleChange}
          />
        </div>

        <div
          className={cardAnimation}
          style={animasiCard(600)}
        >
          <FormKetentuanKontak
            data={informasi}
            onChange={handleChange}
          />
        </div>

      </div>
    </div>
  )
}

export default KelolaInformasi
