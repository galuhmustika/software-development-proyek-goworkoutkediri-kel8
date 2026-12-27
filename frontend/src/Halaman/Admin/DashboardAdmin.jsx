
import { useEffect, useState } from 'react'

import {
  FiShoppingBag,
  FiClock,
  FiDollarSign,
  FiCalendar,
  FiAward,
} from 'react-icons/fi'

import api from '../../services/api'

// COMPONENTS DASHBOARD
import SideBar from '../../components/DashboardAdmin/SideBar'
import TopBar from '../../components/DashboardAdmin/TopBar'
import RingkasanCard from '../../components/DashboardAdmin/RingkasanCard'
import TabelPesanan from '../../components/DashboardAdmin/TabelPesanan'
import InfoAktivitas from '../../components/DashboardAdmin/InfoAktivitas'
import GrafikPendapatan from '../../components/DashboardAdmin/GrafikPendapatan'
import GrafikPelanggan from '../../components/DashboardAdmin/GrafikPelanggan'

// HALAMAN ADMIN
import KelolaBooking from './KelolaBooking'
import KelolaJadwal from './KelolaJadwal'
import KelolaCash from './KelolaCash'
import KelolaGaleri from './KelolaGaleri'
import KelolaInformasi from './KelolaInformasi'
import BukuLaporan from './BukuLaporan'

// MENGAMBIL ARRAY DATA DARI RESPONSE API
const ambilArrayData = (responseData) => {
  if (Array.isArray(responseData)) {
    return responseData
  }

  if (Array.isArray(responseData?.data)) {
    return responseData.data
  }

  if (Array.isArray(responseData?.data?.data)) {
    return responseData.data.data
  }

  return []
}

// NORMALISASI NOMINAL
const normalisasiNominal = (nilai) => {
  if (typeof nilai === 'number') {
    return nilai
  }

  if (typeof nilai === 'string') {
    const angka = Number(nilai.replace(/[^\d]/g, ''))
    return Number.isFinite(angka) ? angka : 0
  }

  return 0
}

// NORMALISASI DATA BOOKING BACKEND
const normalisasiBooking = (item) => {
  const namaPelanggan =
    item.nama ??
    item.nama_pelanggan ??
    item.pelanggan?.nama ??
    '-'

  const namaProgram =
    item.program?.nama_program ??
    item.nama_program ??
    (typeof item.program === 'string' ? item.program : '-')

  const namaPelatih =
    item.pelatih?.nama_pelatih ??
    item.pelatih?.nama ??
    item.nama_pelatih ??
    (typeof item.pelatih === 'string' ? item.pelatih : '-')

  const tanggal =
    item.jadwal?.tanggal ??
    item.tanggal ??
    item.tanggal_booking ??
    item.tanggal_jadwal ??
    ''

  const jam =
    item.jadwal?.jam_mulai ??
    item.jadwal?.jam ??
    item.jam ??
    ''

  let jadwalText = '-'

  if (tanggal && jam) {
    jadwalText = `${tanggal} · ${String(jam).slice(0, 5)}`
  } else if (tanggal) {
    jadwalText = tanggal
  } else if (typeof item.jadwal === 'string') {
    jadwalText = item.jadwal
  }

  const idBooking = String(
    item.id_booking ??
    item.idBooking ??
    item.id ??
    item.kode_booking ??
    ''
  )

  const totalBiaya = normalisasiNominal(
    item.total_tagihan ??
    item.total_biaya ??
    item.total_harga ??
    item.harga_total ??
    item.total_pembayaran ??
    item.harga ??
    0
  )

  const metodePembayaran =
    item.metode_pembayaran ??
    item.metodePembayaran ??
    item.metode_bayar ??
    item.pembayaran ??
    '-'

  return {
    ...item,

    id: idBooking,
    idBooking,

    nama: namaPelanggan,

    inisial:
      item.inisial ??
      (namaPelanggan !== '-'
        ? namaPelanggan
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((kata) => kata.charAt(0).toUpperCase())
            .join('')
        : '-'),

    whatsapp:
      item.no_whatsapp ??
      item.whatsapp ??
      item.pelanggan?.no_whatsapp ??
      '-',

    program: namaProgram,
    pelatih: namaPelatih,
    jadwal: jadwalText,

    totalBiaya,
    totalTagihan: totalBiaya,

    metodePembayaran,

    status:
      item.status_booking ??
      item.status ??
      '-',
  }
}

function DashboardAdmin() {
  const [menuAktif, setMenuAktif] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // DATA DASHBOARD
  const [dataDashboard, setDataDashboard] = useState(null)
  const [pesananTerbaru, setPesananTerbaru] = useState([])
  const [loadingDashboard, setLoadingDashboard] = useState(true)
  const [errorDashboard, setErrorDashboard] = useState('')

  // DATA JADWAL
  const [jadwal, setJadwal] = useState([])

  // DATA BOOKING
  const [booking, setBooking] = useState([])
  const [loadingBooking, setLoadingBooking] = useState(true)
  const [errorBooking, setErrorBooking] = useState('')

  // PEMBAYARAN CASH SEMENTARA DI FRONTEND
  const [daftarPembayaranCash, setDaftarPembayaranCash] = useState({})

  // LOADING KONFIRMASI
  const [loadingKonfirmasi, setLoadingKonfirmasi] = useState(false)

  // MENGAMBIL DATA DASHBOARD
  useEffect(() => {
    const ambilDataDashboard = async () => {
      try {
        setLoadingDashboard(true)
        setErrorDashboard('')

        const response = await api.get('/admin/dashboard')
        const hasil = response.data?.data ?? response.data

        setDataDashboard(hasil)

        const daftarBooking = ambilArrayData(
          hasil?.booking_terbaru
        )

        setPesananTerbaru(
          daftarBooking.map(normalisasiBooking)
        )
      } catch (error) {
        console.error(
          'Gagal mengambil data dashboard:',
          error.response?.data || error
        )

        setErrorDashboard(
          error.response?.data?.message ||
          'Data dashboard gagal dimuat. Silakan coba lagi.'
        )
      } finally {
        setLoadingDashboard(false)
      }
    }

    ambilDataDashboard()
  }, [])

  // MENGAMBIL SELURUH BOOKING
  useEffect(() => {
    const ambilDataBooking = async () => {
      try {
        setLoadingBooking(true)
        setErrorBooking('')

        const response = await api.get('/admin/booking')
        const hasil = response.data?.data ?? response.data

        const daftarBooking = ambilArrayData(hasil)

        setBooking(
          daftarBooking.map(normalisasiBooking)
        )
      } catch (error) {
        console.error(
          'Gagal mengambil daftar booking:',
          error.response?.data || error
        )

        setErrorBooking(
          error.response?.data?.message ||
          'Daftar booking gagal dimuat.'
        )
      } finally {
        setLoadingBooking(false)
      }
    }

    ambilDataBooking()
  }, [])

  // DATA BOOKING UNTUK KELOLA CASH
  // HANYA BOOKING DENGAN METODE PEMBAYARAN CASH
  const bookingCash = booking
    .filter((item) => {
      const metode = String(
        item.metodePembayaran || ''
      ).toLowerCase()

      return (
        metode.includes('cash') ||
        metode.includes('tunai')
      )
    })
    .map((item) => ({
      ...item,

      id: item.id,
      idBooking: item.idBooking,

      namaPelanggan: item.nama,

      totalTagihan: item.totalBiaya,
    }))

  // PINDAH MENU
  const handlePilihMenu = (namaMenu) => {
    setMenuAktif(namaMenu)
    setSidebarOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }

  // KONFIRMASI BOOKING
  const handleKonfirmasiPesanan = async (idPesanan) => {
    if (loadingKonfirmasi) return

    const pesanan =
      booking.find(
        (item) => item.id === String(idPesanan)
      ) ||
      pesananTerbaru.find(
        (item) => item.id === String(idPesanan)
      )

    if (!pesanan || !pesanan.id) {
      alert('Data booking tidak ditemukan.')
      return
    }

    try {
      setLoadingKonfirmasi(true)

      await api.patch(
        `/admin/booking/${pesanan.id}/status`,
        {
          status_booking: 'Dikonfirmasi',
        }
      )

      setBooking((sebelumnya) =>
        sebelumnya.map((item) =>
          item.id === pesanan.id
            ? { ...item, status: 'Dikonfirmasi' }
            : item
        )
      )

      setPesananTerbaru((sebelumnya) =>
        sebelumnya.map((item) =>
          item.id === pesanan.id
            ? { ...item, status: 'Dikonfirmasi' }
            : item
        )
      )

      setDataDashboard((sebelumnya) =>
        sebelumnya
          ? {
              ...sebelumnya,
              booking_menunggu: Math.max(
                0,
                Number(sebelumnya.booking_menunggu || 0) - 1
              ),
            }
          : sebelumnya
      )
    } catch (error) {
      console.error(
        'Gagal mengonfirmasi booking:',
        error.response?.data || error
      )

      alert(
        error.response?.data?.message ||
        'Gagal mengonfirmasi booking. Silakan coba lagi.'
      )
    } finally {
      setLoadingKonfirmasi(false)
    }
  }

  // TANGGAL HARI INI
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')

  const hariIni = `${tahun}-${bulan}-${hari}`

  // FORMAT RUPIAH
  const formatRupiahSingkat = (nilai) => {
    const jumlah = Number(nilai) || 0

    if (jumlah >= 1000000) {
      return `Rp ${(jumlah / 1000000).toLocaleString('id-ID', {
        maximumFractionDigits: 1,
      })} jt`
    }

    if (jumlah >= 1000) {
      return `Rp ${(jumlah / 1000).toLocaleString('id-ID', {
        maximumFractionDigits: 1,
      })} rb`
    }

    return `Rp ${jumlah.toLocaleString('id-ID')}`
  }

  // TOTAL PENDAPATAN
  const totalPendapatan = Number(
    dataDashboard?.total_pendapatan || 0
  )

  // JUMLAH SESI TERSEDIA
  const sesiTersedia = jadwal.filter(
    (item) =>
      item.status === 'Aktif' &&
      item.tanggal >= hariIni &&
      Number(item.jumlahBooking || 0) <
        Number(item.kuota || 0)
  ).length

  // TOTAL BOOKING
  const totalBooking = Number(
    dataDashboard?.total_booking || 0
  )

  // PROGRAM TERBANYAK
  const jumlahProgram = pesananTerbaru.reduce(
    (hasil, item) => {
      const namaProgram = item.program || 'Tidak diketahui'

      if (namaProgram !== '-') {
        hasil[namaProgram] = (hasil[namaProgram] || 0) + 1
      }

      return hasil
    },
    {}
  )

  const programTerbanyak = Object.entries(jumlahProgram)
    .sort((a, b) => b[1] - a[1])[0]

  // RINGKASAN
  const ringkasan = [
    {
      judul: 'Total Pendapatan',
      nilai: formatRupiahSingkat(totalPendapatan),
      keterangan: 'Total pendapatan dari seluruh pembayaran',
      icon: FiDollarSign,
      warna: 'bg-fit-red/10 text-fit-red',
    },
    {
      judul: 'Sesi Tersedia',
      nilai: sesiTersedia.toString(),
      keterangan: 'Slot aktif yang masih tersedia',
      icon: FiClock,
      warna: 'bg-blue-500/10 text-blue-400',
    },
    {
      judul: 'Total Booking',
      nilai: totalBooking.toString(),
      keterangan: 'Seluruh booking tercatat',
      icon: FiShoppingBag,
      warna: 'bg-purple-500/10 text-purple-400',
    },
    {
      judul: 'Program Terbanyak',
      nilai: programTerbanyak ? programTerbanyak[0] : '-',
      keterangan: programTerbanyak
        ? `${programTerbanyak[1]} booking terbaru`
        : 'Belum ada data booking',
      icon: FiAward,
      warna: 'bg-amber-500/10 text-amber-400',
    },
  ]

  // STYLE STATUS
  const getStatusStyle = (status) => {
    if (
      status === 'Menunggu Konfirmasi' ||
      status === 'Menunggu'
    ) {
      return 'bg-amber-500/10 text-amber-400'
    }

    if (status === 'Dikonfirmasi') {
      return 'bg-blue-500/10 text-blue-400'
    }

    if (status === 'Selesai') {
      return 'bg-emerald-500/10 text-emerald-400'
    }

    if (status === 'Dibatalkan') {
      return 'bg-red-500/10 text-red-400'
    }

    return 'bg-[#333333] text-[#B8B8B8]'
  }

  // KONTEN HALAMAN
  const renderKonten = () => {
    switch (menuAktif) {
      case 'Kelola Booking Pelanggan':
        return (
          <>
            {loadingBooking && (
              <div className="mb-4 rounded-xl border border-[#292929] bg-[#171717] p-4 text-sm text-[#B8B8B8]">
                Memuat daftar booking...
              </div>
            )}

            {errorBooking && (
              <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
                {errorBooking}
              </div>
            )}

            <KelolaBooking
              booking={booking}
              setBooking={setBooking}
            />
          </>
        )

      case 'Kelola Jadwal':
        return (
          <KelolaJadwal
            jadwal={jadwal}
            setJadwal={setJadwal}
          />
        )

      case 'Kelola Cash':
        return (
          <>
            {loadingBooking && (
              <div className="mb-4 rounded-xl border border-[#292929] bg-[#171717] p-4 text-sm text-[#B8B8B8]">
                Memuat booking Cash...
              </div>
            )}

            {errorBooking && (
              <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
                {errorBooking}
              </div>
            )}

            <KelolaCash
              booking={bookingCash}
              daftarPembayaran={daftarPembayaranCash}
              setDaftarPembayaran={setDaftarPembayaranCash}
            />
          </>
        )

      case 'Kelola Galeri':
        return <KelolaGaleri />

      case 'Kelola Informasi':
        return <KelolaInformasi />

      case 'Buku Laporan':
        return <BukuLaporan />

      case 'Dashboard':
        return (
          <>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
                  Dashboard
                </h1>

                <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
                  Selamat datang kembali, Admin!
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

            {loadingDashboard && (
              <div className="mb-5 rounded-xl border border-[#292929] bg-[#171717] p-4 text-sm text-[#B8B8B8]">
                Memuat data dashboard...
              </div>
            )}

            {errorDashboard && (
              <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
                {errorDashboard}
              </div>
            )}

            <RingkasanCard ringkasan={ringkasan} />

            <div className="my-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
              <GrafikPendapatan
                totalPendapatan={dataDashboard?.total_pendapatan ?? 0}
                pendapatanBulanIni={
                  dataDashboard?.pendapatan_bulan_ini ?? 0
                }
              />

              <GrafikPelanggan
                distribusiArea={
                  dataDashboard?.distribusi_area ?? []
                }
              />
            </div>

            <TabelPesanan
              pesananTerbaru={pesananTerbaru}
              getStatusStyle={getStatusStyle}
              setMenuAktif={handlePilihMenu}
              onKonfirmasiPesanan={handleKonfirmasiPesanan}
            />

            <InfoAktivitas
              bookingMenunggu={
                dataDashboard?.booking_menunggu ?? 0
              }
            />
          </>
        )

      default:
        return (
          <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-[#292929] bg-[#171717] px-6 text-center">
            <h2 className="text-xl font-bold text-white">
              {menuAktif}
            </h2>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#888888]">
              Halaman {menuAktif.toLowerCase()} akan digunakan
              untuk mengelola data Go Work Out Kediri.
              Fitur ini akan dikembangkan pada tahap berikutnya.
            </p>

            <button
              type="button"
              onClick={() => handlePilihMenu('Dashboard')}
              className="gwo-button mt-6 rounded-xl bg-fit-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              Kembali ke Dashboard
            </button>
          </div>
        )
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0D0D0D] font-[Poppins] text-white">

      <SideBar
        menuAktif={menuAktif}
        setMenuAktif={handlePilihMenu}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div
        className={`min-h-screen min-w-0 transition-[padding] duration-300 ease-in-out ${
          sidebarOpen ? 'lg:pl-[270px]' : 'lg:pl-0'
        }`}
      >
        <TopBar
          menuAktif={menuAktif}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          setMenuAktif={handlePilihMenu}
        />

        <div
          key={menuAktif}
          className="mx-auto min-h-[70vh] w-full max-w-[1600px] animate-[fadeUp_0.35s_ease-out_both] px-4 py-7 sm:px-7 lg:px-9 lg:py-9"
        >
          {renderKonten()}
        </div>

        <footer className="border-t border-[#292929] px-5 py-5 text-center">
          <p className="text-[10px] text-[#666666]">
            © {new Date().getFullYear()} Go Work Out Kediri. Admin Dashboard.
          </p>
        </footer>
      </div>
    </main>
  )
}

export default DashboardAdmin
