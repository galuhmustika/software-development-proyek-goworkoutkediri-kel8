
import { useMemo, useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

import FilterPeriode from '../../components/BukuLaporan/FilterPeriode'
import LaporanPendapatan from '../../components/BukuLaporan/LaporanPendapatan'
import LaporanPelanggan from '../../components/BukuLaporan/LaporanPelanggan'
import LaporanBooking from '../../components/BukuLaporan/LaporanBooking'
import LaporanWilayah from '../../components/BukuLaporan/LaporanWilayah'

// DATA DUMMY PENDAPATAN
const pendapatanDummy = [
  { id: 1, tanggal: '2026-12-01', pelanggan: 'Nadia Putri', program: 'Personal Home', metode: 'Cash', jumlah: 25000, status: 'Lunas' },
  { id: 2, tanggal: '2026-12-02', pelanggan: 'Dina Amelia', program: 'Group Home', metode: 'QRIS', jumlah: 50000, status: 'Lunas' },
  { id: 3, tanggal: '2026-12-03', pelanggan: 'Rizky Pratama', program: 'Personal Home', metode: 'Transfer BRI', jumlah: 25000, status: 'Lunas' },
  { id: 4, tanggal: '2026-12-04', pelanggan: 'Salsa Maharani', program: 'Group Home', metode: 'QRIS', jumlah: 75000, status: 'Lunas' },
  { id: 5, tanggal: '2026-12-05', pelanggan: 'Fajar Ramadhan', program: 'Personal Home', metode: 'Cash', jumlah: 25000, status: 'Belum Lunas' },
  { id: 6, tanggal: '2026-12-06', pelanggan: 'Nadia Putri', program: 'Personal Home', metode: 'Transfer BRI', jumlah: 25000, status: 'Lunas' },
  { id: 7, tanggal: '2026-12-07', pelanggan: 'Aulia Safitri', program: 'Group Home', metode: 'QRIS', jumlah: 100000, status: 'Lunas' },
  { id: 8, tanggal: '2026-12-08', pelanggan: 'Dimas Saputra', program: 'Personal Home', metode: 'Cash', jumlah: 25000, status: 'Lunas' },
  { id: 9, tanggal: '2026-12-09', pelanggan: 'Maya Anggraini', program: 'Group Home', metode: 'Transfer BRI', jumlah: 75000, status: 'Lunas' },
  { id: 10, tanggal: '2026-12-10', pelanggan: 'Galih Prakoso', program: 'Personal Home', metode: 'QRIS', jumlah: 25000, status: 'Belum Lunas' },
  { id: 11, tanggal: '2026-11-15', pelanggan: 'Rani Oktavia', program: 'Personal Home', metode: 'Cash', jumlah: 25000, status: 'Lunas' },
  { id: 12, tanggal: '2026-11-20', pelanggan: 'Andi Firmansyah', program: 'Group Home', metode: 'QRIS', jumlah: 100000, status: 'Lunas' },
]

// DATA DUMMY PELANGGAN
const pelangganDummy = [
  { id: 1, nama: 'Nadia Putri', whatsapp: '081234567801', gender: 'Perempuan', program: 'Personal Home', kecamatan: 'Mojoroto', tanggal: '2026-12-01' },
  { id: 2, nama: 'Dina Amelia', whatsapp: '081234567802', gender: 'Perempuan', program: 'Group Home', kecamatan: 'Kota', tanggal: '2026-12-02' },
  { id: 3, nama: 'Rizky Pratama', whatsapp: '081234567803', gender: 'Laki-laki', program: 'Personal Home', kecamatan: 'Pesantren', tanggal: '2026-12-03' },
  { id: 4, nama: 'Salsa Maharani', whatsapp: '081234567804', gender: 'Perempuan', program: 'Group Home', kecamatan: 'Mojoroto', tanggal: '2026-12-04' },
  { id: 5, nama: 'Fajar Ramadhan', whatsapp: '081234567805', gender: 'Laki-laki', program: 'Personal Home', kecamatan: 'Kota', tanggal: '2026-12-05' },
  { id: 6, nama: 'Aulia Safitri', whatsapp: '081234567806', gender: 'Perempuan', program: 'Group Home', kecamatan: 'Pesantren', tanggal: '2026-12-07' },
  { id: 7, nama: 'Dimas Saputra', whatsapp: '081234567807', gender: 'Laki-laki', program: 'Personal Home', kecamatan: 'Mojoroto', tanggal: '2026-12-08' },
  { id: 8, nama: 'Maya Anggraini', whatsapp: '081234567808', gender: 'Perempuan', program: 'Group Home', kecamatan: 'Kota', tanggal: '2026-12-09' },
  { id: 9, nama: 'Galih Prakoso', whatsapp: '081234567809', gender: 'Laki-laki', program: 'Personal Home', kecamatan: 'Pesantren', tanggal: '2026-12-10' },
  { id: 10, nama: 'Rani Oktavia', whatsapp: '081234567810', gender: 'Perempuan', program: 'Personal Home', kecamatan: 'Mojoroto', tanggal: '2026-11-15' },
]

// DATA DUMMY BOOKING
const bookingDummy = [
  { id: 'GWO-001', tanggal: '2026-12-01', pelanggan: 'Nadia Putri', program: 'Personal Home', pelatih: 'Coach Elle', jadwal: '07.00', status: 'Selesai' },
  { id: 'GWO-002', tanggal: '2026-12-02', pelanggan: 'Dina Amelia', program: 'Group Home', pelatih: 'Coach Ardian', jadwal: '08.00', status: 'Selesai' },
  { id: 'GWO-003', tanggal: '2026-12-03', pelanggan: 'Rizky Pratama', program: 'Personal Home', pelatih: 'Coach Erika', jadwal: '09.00', status: 'Menunggu Konfirmasi' },
  { id: 'GWO-004', tanggal: '2026-12-04', pelanggan: 'Salsa Maharani', program: 'Group Home', pelatih: 'Coach Elle', jadwal: '10.00', status: 'Selesai' },
  { id: 'GWO-005', tanggal: '2026-12-05', pelanggan: 'Fajar Ramadhan', program: 'Personal Home', pelatih: 'Coach Galuh', jadwal: '11.00', status: 'Dibatalkan' },
  { id: 'GWO-006', tanggal: '2026-12-07', pelanggan: 'Aulia Safitri', program: 'Group Home', pelatih: 'Coach Vena', jadwal: '19.30', status: 'Selesai' },
  { id: 'GWO-007', tanggal: '2026-12-08', pelanggan: 'Dimas Saputra', program: 'Personal Home', pelatih: 'Coach Elle', jadwal: '07.00', status: 'Selesai' },
  { id: 'GWO-008', tanggal: '2026-12-09', pelanggan: 'Maya Anggraini', program: 'Group Home', pelatih: 'Coach Ardian', jadwal: '08.00', status: 'Menunggu Konfirmasi' },
  { id: 'GWO-009', tanggal: '2026-12-10', pelanggan: 'Galih Prakoso', program: 'Personal Home', pelatih: 'Coach Erika', jadwal: '09.00', status: 'Selesai' },
  { id: 'GWO-010', tanggal: '2026-11-15', pelanggan: 'Rani Oktavia', program: 'Personal Home', pelatih: 'Coach Elle', jadwal: '10.00', status: 'Selesai' },
]

function BukuLaporan() {
  const [tanggalMulai, setTanggalMulai] = useState('2026-12-01')
  const [tanggalAkhir, setTanggalAkhir] = useState('2026-12-31')

  // ANIMASI KEMUNCULAN
  const animasiCard = (delay) => ({
    animationDelay: `${delay}ms`,
  })

  const cardAnimation =
    'animate-[fadeUp_0.5s_ease-out_both]'

  // FILTER DATA PENDAPATAN
  const pendapatan = useMemo(
    () =>
      pendapatanDummy.filter(
        (item) =>
          item.tanggal >= tanggalMulai &&
          item.tanggal <= tanggalAkhir,
      ),
    [tanggalMulai, tanggalAkhir],
  )

  // FILTER DATA PELANGGAN
  const pelanggan = useMemo(
    () =>
      pelangganDummy.filter(
        (item) =>
          item.tanggal >= tanggalMulai &&
          item.tanggal <= tanggalAkhir,
      ),
    [tanggalMulai, tanggalAkhir],
  )

  // FILTER DATA BOOKING
  const booking = useMemo(
    () =>
      bookingDummy.filter(
        (item) =>
          item.tanggal >= tanggalMulai &&
          item.tanggal <= tanggalAkhir,
      ),
    [tanggalMulai, tanggalAkhir],
  )

  return (
    <div className="min-h-screen min-w-0 space-y-6 text-white">

      {/* HEADER */}
      <div
        className={`${cardAnimation} mb-7 flex flex-wrap items-end justify-between gap-3`}
        style={animasiCard(0)}
      >
        <div>
          <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
            Buku Laporan
          </h1>

          <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
            Lihat rincian pendapatan, pelanggan, booking, dan wilayah layanan.
          </p>
        </div>

        <div className="page-date-enter flex items-center gap-2 rounded-xl border border-[#303030] bg-[#1A1A1A] px-4 py-2.5 text-xs text-[#B8B8B8] transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#20191A] hover:text-white">
          <FiCalendar size={14} />

          {new Date().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>

      {/* FILTER PERIODE */}
      <div
        className={cardAnimation}
        style={animasiCard(100)}
      >
        <FilterPeriode
          tanggalMulai={tanggalMulai}
          tanggalAkhir={tanggalAkhir}
          onTanggalMulaiChange={setTanggalMulai}
          onTanggalAkhirChange={setTanggalAkhir}
        />
      </div>

      {/* LAPORAN PENDAPATAN */}
      <div
        className={cardAnimation}
        style={animasiCard(200)}
      >
        <LaporanPendapatan
          data={pendapatan}
          pelanggan={pelanggan}
          booking={booking}
        />
      </div>

      {/* LAPORAN PELANGGAN */}
      <div
        className={cardAnimation}
        style={animasiCard(300)}
      >
        <LaporanPelanggan data={pelanggan} />
      </div>

      {/* LAPORAN BOOKING */}
      <div
        className={cardAnimation}
        style={animasiCard(400)}
      >
        <LaporanBooking data={booking} />
      </div>

      {/* LAPORAN WILAYAH */}
      <div
        className={cardAnimation}
        style={animasiCard(500)}
      >
        <LaporanWilayah data={pelanggan} />
      </div>

    </div>
  )
}

export default BukuLaporan
