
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

function DashboardAdmin() {
  const [menuAktif, setMenuAktif] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // DATA DASHBOARD DARI BACKEND
  const [dataDashboard, setDataDashboard] = useState(null)
  const [pesananTerbaru, setPesananTerbaru] = useState([])
  const [loadingDashboard, setLoadingDashboard] = useState(true)
  const [errorDashboard, setErrorDashboard] = useState('')

  // DATA JADWAL BERSAMA KELOLA JADWAL
  const [jadwal, setJadwal] = useState([])

  // DATA BOOKING UTAMA
  const [booking, setBooking] = useState([])

  // RIWAYAT PEMBAYARAN CASH BERSAMA KELOLA CASH
  const [daftarPembayaranCash, setDaftarPembayaranCash] = useState({})

  // MENGAMBIL DATA DASHBOARD DARI BACKEND
  useEffect(() => {
    const ambilDataDashboard = async () => {
      try {
        setLoadingDashboard(true)
        setErrorDashboard('')

        const response = await api.get('/admin/dashboard')

        const hasil = response.data?.data ?? response.data

        setDataDashboard(hasil)

        // DATA BOOKING TERBARU
        const daftarBooking = Array.isArray(hasil?.booking_terbaru)
          ? hasil.booking_terbaru
          : []

        const bookingTerbaru = daftarBooking.map((item) => {
          const namaPelanggan =
            item.nama ??
            item.nama_pelanggan ??
            item.pelanggan?.nama ??
            '-'

          return {
            ...item,

            id:
              item.id ??
              item.id_booking ??
              item.kode_booking ??
              '-',

            nama: namaPelanggan,

            inisial:
              item.inisial ??
              (namaPelanggan !== '-'
                ? namaPelanggan
                    .split(' ')
                    .map((kata) => kata[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()
                : '-'),

            whatsapp:
              item.whatsapp ??
              item.no_whatsapp ??
              item.pelanggan?.no_whatsapp ??
              '-',

            program:
              item.program?.nama_program ??
              item.nama_program ??
              item.program ??
              '-',

            pelatih:
              item.pelatih?.nama ??
              item.nama_pelatih ??
              item.pelatih ??
              '-',

            jadwal: item.jadwal?.tanggal
              ? `${item.jadwal.tanggal} · ${item.jadwal.jam ?? ''}`
              : item.tanggal_jadwal ?? item.jadwal ?? '-',

            totalBiaya:
              item.total_biaya ??
              item.total_harga ??
              item.harga ??
              '-',

            metodePembayaran:
              item.metode_pembayaran ??
              item.metodePembayaran ??
              '-',

            status: item.status ?? '-',
          }
        })

        setPesananTerbaru(bookingTerbaru)
      } catch (error) {
        console.error('Gagal mengambil data dashboard:', error)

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

  // DATA BOOKING UNTUK KELOLA CASH
  const bookingCash = booking.map((item) => ({
    ...item,
    idBooking: item.id,
    namaPelanggan: item.nama,
    totalTagihan:
      typeof item.totalBiaya === 'number'
        ? item.totalBiaya
        : Number(
            String(item.totalBiaya || '').replace(/[^\d]/g, '')
          ) || 0,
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

  // KONFIRMASI PESANAN
  const handleKonfirmasiPesanan = (idPesanan) => {
    setBooking((dataSebelumnya) =>
      dataSebelumnya.map((pesanan) => {
        if (
          pesanan.id === idPesanan &&
          pesanan.status === 'Menunggu Konfirmasi'
        ) {
          return {
            ...pesanan,
            status: 'Dikonfirmasi',
          }
        }

        return pesanan
      })
    )

    setPesananTerbaru((dataSebelumnya) =>
      dataSebelumnya.map((pesanan) => {
        if (
          pesanan.id === idPesanan &&
          pesanan.status === 'Menunggu Konfirmasi'
        ) {
          return {
            ...pesanan,
            status: 'Dikonfirmasi',
          }
        }

        return pesanan
      })
    )
  }

  // TANGGAL HARI INI
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')

  const hariIni = `${tahun}-${bulan}-${hari}`

  // FORMAT RUPIAH SINGKAT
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

  // TOTAL PENDAPATAN DARI BACKEND
  const totalPendapatan = Number(
    dataDashboard?.total_pendapatan || 0
  )

  // JUMLAH SESI YANG MASIH TERSEDIA
  const sesiTersedia = jadwal.filter(
    (item) =>
      item.status === 'Aktif' &&
      item.tanggal >= hariIni &&
      Number(item.jumlahBooking || 0) < Number(item.kuota || 0)
  ).length

  // TOTAL BOOKING DARI BACKEND
  const totalBooking = Number(dataDashboard?.total_booking || 0)

  // PROGRAM TERBANYAK DARI BOOKING TERBARU
  const jumlahProgram = pesananTerbaru.reduce((hasil, item) => {
    const namaProgram = item.program || 'Tidak diketahui'

    if (namaProgram !== '-') {
      hasil[namaProgram] = (hasil[namaProgram] || 0) + 1
    }

    return hasil
  }, {})

  const programTerbanyak = Object.entries(jumlahProgram)
    .sort((a, b) => b[1] - a[1])[0]

  // DATA RINGKASAN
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
      nilai: programTerbanyak
        ? programTerbanyak[0]
        : '-',
      keterangan: programTerbanyak
        ? `${programTerbanyak[1]} booking terbaru`
        : 'Belum ada data booking',
      icon: FiAward,
      warna: 'bg-amber-500/10 text-amber-400',
    },
  ]

  // STYLE STATUS
  const getStatusStyle = (status) => {
    if (status === 'Menunggu Konfirmasi') {
      return 'bg-amber-500/10 text-amber-400'
    }

    if (status === 'Dikonfirmasi') {
      return 'bg-blue-500/10 text-blue-400'
    }

    if (status === 'Selesai') {
      return 'bg-emerald-500/10 text-emerald-400'
    }

    return 'bg-[#333333] text-[#B8B8B8]'
  }

  // KONTEN HALAMAN
  const renderKonten = () => {
    switch (menuAktif) {
      case 'Kelola Booking Pelanggan':
        return (
          <KelolaBooking
            booking={booking}
            setBooking={setBooking}
          />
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
          <KelolaCash
            booking={bookingCash}
            daftarPembayaran={daftarPembayaranCash}
            setDaftarPembayaran={setDaftarPembayaranCash}
          />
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
            {/* JUDUL HALAMAN */}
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

            {/* LOADING */}
            {loadingDashboard && (
              <div className="mb-5 rounded-xl border border-[#292929] bg-[#171717] p-4 text-sm text-[#B8B8B8]">
                Memuat data dashboard...
              </div>
            )}

            {/* ERROR */}
            {errorDashboard && (
              <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
                {errorDashboard}
              </div>
            )}

            {/* RINGKASAN */}
            <RingkasanCard ringkasan={ringkasan} />

            {/* GRAFIK */}
            <div className="my-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
              <GrafikPendapatan 
                 totalPendapatan={dataDashboard?.total_pendapatan ?? 0}
                 pendapatanBulanIni={dataDashboard?.pendapatan_bulan_ini ?? 0}
              />
              <GrafikPelanggan 
                distribusiArea={dataDashboard?.distribusi_area ?? []}
              />
            </div>

            {/* PESANAN TERBARU */}
            <TabelPesanan
              pesananTerbaru={pesananTerbaru}
              getStatusStyle={getStatusStyle}
              setMenuAktif={handlePilihMenu}
              onKonfirmasiPesanan={handleKonfirmasiPesanan}
            />

            {/* AKTIVITAS */}
            <InfoAktivitas 
              bookingMenunggu={dataDashboard?.booking_menunggu ?? 0}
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

      {/* SIDEBAR */}
      <SideBar
        menuAktif={menuAktif}
        setMenuAktif={handlePilihMenu}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* AREA UTAMA */}
      <div
        className={`min-h-screen min-w-0 transition-[padding] duration-300 ease-in-out ${
          sidebarOpen ? 'lg:pl-[270px]' : 'lg:pl-0'
        }`}
      >
        {/* TOPBAR */}
        <TopBar
          menuAktif={menuAktif}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          setMenuAktif={handlePilihMenu}
        />

        {/* KONTEN */}
        <div
          key={menuAktif}
          className="mx-auto min-h-[70vh] w-full max-w-[1600px] animate-[fadeUp_0.35s_ease-out_both] px-4 py-7 sm:px-7 lg:px-9 lg:py-9"
        >
          {renderKonten()}
        </div>

        {/* FOOTER */}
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
