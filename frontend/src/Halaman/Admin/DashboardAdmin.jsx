import { useState } from 'react'
import {
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiDollarSign,
} from 'react-icons/fi'

import SideBar from '../../components/Admin/SideBar'
import TopBar from '../../components/Admin/TopBar'
import RingkasanCard from '../../components/Admin/RingkasanCard'
import TabelPesanan from '../../components/Admin/TabelPesanan'
import InfoAktivitas from '../../components/Admin/InfoAktivitas'
import GrafikPendapatan from '../../components/Admin/GrafikPendapatan'
import GrafikPelanggan from '../../components/Admin/GrafikPelanggan'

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

  // KONFIRMASI PESANAN DARI DASHBOARD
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

  // HITUNG JUMLAH PESANAN MENUNGGU
  const jumlahMenungguDiDaftar = pesananTerbaru.filter(
    (pesanan) => pesanan.status === 'Menunggu Konfirmasi'
  ).length

  // Angka 12 merupakan total contoh awal, termasuk pesanan
  // yang tidak ditampilkan pada daftar lima pesanan terbaru.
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

  // STYLE STATUS PESANAN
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
    if (menuAktif !== 'Dashboard') {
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
            onClick={() => setMenuAktif('Dashboard')}
            className="mt-6 rounded-xl bg-fit-red px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-700 active:scale-95"
          >
            Kembali ke Dashboard
          </button>
        </div>
      )
    }

    return (
      <>
        {/* PAGE TITLE */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#888888]">
              Selamat datang kembali, Admin!
            </p>
          </div>

          <div className="rounded-xl border border-[#303030] bg-[#1A1A1A] px-4 py-2.5 text-xs text-[#B8B8B8]">
            {new Date().toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <RingkasanCard ringkasan={ringkasan} />

        {/* GRAFIK STATISTIK */}
        <div className="my-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <GrafikPendapatan />
          <GrafikPelanggan />
        </div>

        {/* PESANAN TERBARU */}
        <TabelPesanan
          pesananTerbaru={pesananTerbaru}
          getStatusStyle={getStatusStyle}
          setMenuAktif={setMenuAktif}
          onKonfirmasiPesanan={handleKonfirmasiPesanan}
        />

        {/* INFO AKTIVITAS */}
        <InfoAktivitas />
      </>
    )
  }

  return (
    <main className="min-h-screen bg-[#0D0D0D] font-[Poppins] text-white">

      {/* SIDEBAR */}
      <SideBar
        menuAktif={menuAktif}
        setMenuAktif={setMenuAktif}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* MAIN AREA */}
      <div
        className={`min-h-screen transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'lg:pl-[270px]' : 'lg:pl-0'
        }`}
      >
        {/* TOPBAR */}
        <TopBar
          menuAktif={menuAktif}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          setMenuAktif={setMenuAktif}
        />

        {/* PAGE CONTENT */}
        <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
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
