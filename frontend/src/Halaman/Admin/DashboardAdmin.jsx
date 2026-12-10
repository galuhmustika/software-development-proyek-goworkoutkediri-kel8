
import { useState } from 'react'

import {
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiDollarSign,
  FiCalendar,
} from 'react-icons/fi'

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

function DashboardAdmin() {
  const [menuAktif, setMenuAktif] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // DATA PESANAN CONTOH
  const [pesananTerbaru, setPesananTerbaru] = useState([
    {
      id: 'GWO-001',
      inisial: 'AP',
      nama: 'Andi Pratama',
      program: 'Personal Home',
      pelatih: 'Coach Elle',
      jadwal: '08 Des 2026 · 07.00',
      totalBiaya: 'Rp30.000',
      metodePembayaran: 'Cash',
      status: 'Menunggu Konfirmasi',
    },
    {
      id: 'GWO-002',
      inisial: 'SR',
      nama: 'Siti Rahma',
      program: 'Personal Home',
      pelatih: 'Coach Erika',
      jadwal: '08 Des 2026 · 08.00',
      totalBiaya: 'Rp35.000',
      metodePembayaran: 'QRIS',
      status: 'Dikonfirmasi',
    },
    {
      id: 'GWO-003',
      inisial: 'BS',
      nama: 'Budi Santoso',
      program: 'Group Home',
      pelatih: 'Coach Ardian',
      jadwal: '09 Des 2026 · 09.00',
      totalBiaya: 'Rp75.000',
      metodePembayaran: 'BRI',
      status: 'Selesai',
    },
    {
      id: 'GWO-004',
      inisial: 'DA',
      nama: 'Dewi Anggraini',
      program: 'Personal Home',
      pelatih: 'Coach Galuh',
      jadwal: '09 Des 2026 · 19.30',
      totalBiaya: 'Rp30.000',
      metodePembayaran: 'Cash',
      status: 'Menunggu Konfirmasi',
    },
    {
      id: 'GWO-005',
      inisial: 'RM',
      nama: 'Rizky Maulana',
      program: 'Personal Home',
      pelatih: 'Coach Vena',
      jadwal: '10 Des 2026 · 10.00',
      totalBiaya: 'Rp30.000',
      metodePembayaran: 'QRIS',
      status: 'Dikonfirmasi',
    },
  ])

  // DATA BOOKING UNTUK KELOLA CASH
  const bookingCash = pesananTerbaru.map((item) => ({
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
    setPesananTerbaru((pesananSebelumnya) =>
      pesananSebelumnya.map((pesanan) => {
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

  // JUMLAH PESANAN MENUNGGU
  const jumlahMenungguDiDaftar = pesananTerbaru.filter(
    (pesanan) => pesanan.status === 'Menunggu Konfirmasi'
  ).length

  const jumlahMenunggu = 10 + jumlahMenungguDiDaftar

  // DATA RINGKASAN
  const ringkasan = [
    {
      judul: 'Total Pesanan',
      nilai: '128',
      keterangan: 'Seluruh booking',
      icon: FiShoppingBag,
      warna: 'bg-blue-500/10 text-blue-400',
    },
    {
      judul: 'Menunggu Konfirmasi',
      nilai: jumlahMenunggu.toString(),
      keterangan: 'Perlu ditindaklanjuti',
      icon: FiClock,
      warna: 'bg-amber-500/10 text-amber-400',
    },
    {
      judul: 'Sesi Selesai',
      nilai: '86',
      keterangan: 'Latihan terselesaikan',
      icon: FiCheckCircle,
      warna: 'bg-emerald-500/10 text-emerald-400',
    },
    {
      judul: 'Total Pendapatan',
      nilai: 'Rp 8,5 jt',
      keterangan: 'Pendapatan tercatat',
      icon: FiDollarSign,
      warna: 'bg-fit-red/10 text-fit-red',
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
        return <KelolaBooking />

      case 'Kelola Jadwal':
        return <KelolaJadwal />

      case 'Kelola Cash':
        return <KelolaCash booking={bookingCash} />

      case 'Kelola Galeri':
        return <KelolaGaleri />

      case 'Kelola Informasi':
        return <KelolaInformasi />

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

            {/* RINGKASAN */}
            <RingkasanCard ringkasan={ringkasan} />

            {/* GRAFIK */}
            <div className="my-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
              <GrafikPendapatan />
              <GrafikPelanggan />
            </div>

            {/* PESANAN TERBARU */}
            <TabelPesanan
              pesananTerbaru={pesananTerbaru}
              getStatusStyle={getStatusStyle}
              setMenuAktif={handlePilihMenu}
              onKonfirmasiPesanan={handleKonfirmasiPesanan}
            />

            {/* AKTIVITAS */}
            <InfoAktivitas />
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
