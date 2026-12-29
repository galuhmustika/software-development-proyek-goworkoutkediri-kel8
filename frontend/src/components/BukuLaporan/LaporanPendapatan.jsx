
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import * as XLSX from 'xlsx'
import {
  FiCreditCard,
  FiDollarSign,
  FiDownload,
  FiFileText,
  FiChevronDown,
} from 'react-icons/fi'

import GrafikPendapatan from './GrafikPendapatan'
import TabelPendapatan from './TabelPendapatan'

// FORMAT RUPIAH
function formatRupiah(nilai) {
  return Number(nilai || 0).toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
}

function LaporanPendapatan({
  data = [],
  pelanggan = [],
  booking = [],
}) {
  const [menuTerbuka, setMenuTerbuka] = useState(false)
  const [formatAktif, setFormatAktif] = useState('')
  const [posisiMenu, setPosisiMenu] = useState({
    top: 0,
    right: 12,
  })

  const tombolCSVRef = useRef(null)
  const menuRef = useRef(null)

  // PERHITUNGAN PENDAPATAN
  const lunas = data.filter((item) => item.status === 'Lunas')
  const belumLunas = data.filter((item) => item.status !== 'Lunas')

  const totalLunas = lunas.reduce(
    (sum, item) => sum + Number(item.jumlah),
    0,
  )

  const totalBelumLunas = belumLunas.reduce(
    (sum, item) => sum + Number(item.jumlah),
    0,
  )

  const metode = ['Cash', 'QRIS', 'Transfer BRI'].map((nama) => ({
    nama,
    total: lunas
      .filter((item) => item.metode === nama)
      .reduce((sum, item) => sum + Number(item.jumlah), 0),
  }))

  // DATA WILAYAH BERDASARKAN PELANGGAN
  const wilayah = ['Mojoroto', 'Kota', 'Pesantren'].map((nama) => ({
    kecamatan: nama,
    jumlahPelanggan: pelanggan.filter(
      (item) => item.kecamatan === nama,
    ).length,
  }))

  // DATA PENDAPATAN
  const dataPendapatan = data.map((item) => ({
    Tanggal: item.tanggal,
    Pelanggan: item.pelanggan,
    Program: item.program,
    MetodePembayaran: item.metode,
    Jumlah: item.jumlah,
    Status: item.status,
  }))

  // DATA PELANGGAN
  const dataPelanggan = pelanggan.map((item) => ({
    Nama: item.nama,
    WhatsApp: item.whatsapp,
    Gender: item.gender,
    Program: item.program,
    Kecamatan: item.kecamatan,
    TanggalBergabung: item.tanggal,
  }))

  // DATA BOOKING
  const dataBooking = booking.map((item) => ({
    IDBooking: item.id,
    Tanggal: item.tanggal,
    Pelanggan: item.pelanggan,
    Program: item.program,
    Pelatih: item.pelatih,
    Jadwal: item.jadwal,
    Status: item.status,
  }))

  // DATA WILAYAH
  const dataWilayah = wilayah.map((item) => ({
    Kecamatan: item.kecamatan,
    JumlahPelanggan: item.jumlahPelanggan,
  }))

  // MENGATUR POSISI DROPDOWN
  const aturPosisiMenu = () => {
    if (!tombolCSVRef.current) return

    const rect = tombolCSVRef.current.getBoundingClientRect()

    const lebarMenu = Math.min(224, window.innerWidth - 24)
    const tinggiMenu = 220
    const ruangBawah = window.innerHeight - rect.bottom

    const top =
      ruangBawah < tinggiMenu + 16
        ? Math.max(8, rect.top - tinggiMenu - 8)
        : rect.bottom + 8

    const right = Math.max(
      12,
      Math.min(
        window.innerWidth - rect.right,
        window.innerWidth - lebarMenu - 12,
      ),
    )

    setPosisiMenu({
      top,
      right,
    })
  }

  // KLIK DI LUAR DROPDOWN DAN ESCAPE
  useEffect(() => {
    if (!menuTerbuka) return

    aturPosisiMenu()

    const handleKlikLuar = (event) => {
      if (
        tombolCSVRef.current?.contains(event.target) ||
        menuRef.current?.contains(event.target)
      ) {
        return
      }

      setMenuTerbuka(false)
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuTerbuka(false)
      }
    }

    const handlePerubahanPosisi = () => {
      aturPosisiMenu()
    }

    document.addEventListener('pointerdown', handleKlikLuar)
    document.addEventListener('keydown', handleEscape)

    window.addEventListener('resize', handlePerubahanPosisi)
    window.addEventListener('scroll', handlePerubahanPosisi, true)

    return () => {
      document.removeEventListener('pointerdown', handleKlikLuar)
      document.removeEventListener('keydown', handleEscape)

      window.removeEventListener('resize', handlePerubahanPosisi)
      window.removeEventListener('scroll', handlePerubahanPosisi, true)
    }
  }, [menuTerbuka])

  // FUNGSI UNDUH CSV
  const buatCSV = (dataExport, namaFile) => {
    if (!dataExport.length) {
      window.alert('Tidak ada data untuk diunduh pada periode ini.')
      return
    }

    const worksheet = XLSX.utils.json_to_sheet(dataExport)
    const csv = XLSX.utils.sheet_to_csv(worksheet)

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${namaFile}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    window.setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 1000)
  }

  // FUNGSI MEMBUAT WORKSHEET EXCEL
  const buatWorksheet = (workbook, dataExport, namaSheet) => {
    if (!dataExport.length) {
      return
    }

    const worksheet = XLSX.utils.json_to_sheet(dataExport)
    const kolom = Object.keys(dataExport[0])

    if (kolom.length) {
      worksheet['!cols'] = kolom.map((key) => ({
        wch: Math.max(key.length + 3, 18),
      }))
    }

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      namaSheet,
    )
  }

  // FUNGSI UNDUH EXCEL
  const buatExcel = () => {
    const workbook = XLSX.utils.book_new()

    const daftarSheet = [
      {
        nama: 'Pendapatan',
        data: dataPendapatan,
      },
      {
        nama: 'Pelanggan',
        data: dataPelanggan,
      },
      {
        nama: 'Booking',
        data: dataBooking,
      },
      {
        nama: 'Wilayah',
        data: dataWilayah,
      },
    ]

    daftarSheet.forEach((item) => {
      buatWorksheet(workbook, item.data, item.nama)
    })

    if (!workbook.SheetNames.length) {
      window.alert('Tidak ada data untuk diunduh pada periode ini.')
      return
    }

    XLSX.writeFile(
      workbook,
      'Laporan-Go-Workout-Kediri.xlsx',
    )
  }

  // PILIH FORMAT UNDUHAN
  const handleUnduh = (jenis) => {
    setFormatAktif(jenis)

    try {
      if (jenis === 'excel') {
        buatExcel()
      }

      if (jenis === 'pendapatan') {
        buatCSV(dataPendapatan, 'Laporan-Pendapatan')
      }

      if (jenis === 'pelanggan') {
        buatCSV(dataPelanggan, 'Laporan-Pelanggan')
      }

      if (jenis === 'booking') {
        buatCSV(dataBooking, 'Laporan-Booking')
      }

      if (jenis === 'wilayah') {
        buatCSV(dataWilayah, 'Laporan-Wilayah')
      }
    } catch (error) {
      console.error('Gagal mengunduh laporan:', error)

      window.alert(
        'Terjadi kesalahan saat mengunduh laporan.',
      )
    } finally {
      window.setTimeout(() => {
        setFormatAktif('')
        setMenuTerbuka(false)
      }, 300)
    }
  }

  // PILIHAN CSV
  const pilihanCSV = [
    {
      value: 'pendapatan',
      label: 'Laporan Pendapatan',
    },
    {
      value: 'pelanggan',
      label: 'Laporan Pelanggan',
    },
    {
      value: 'booking',
      label: 'Laporan Booking',
    },
    {
      value: 'wilayah',
      label: 'Laporan Wilayah',
    },
  ]

  return (
    <section className="space-y-4 animate-[fadeUp_0.4s_ease-out_both]">

      {/* JUDUL DAN TOMBOL UNDUH */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-white sm:text-xl">
          Laporan Pendapatan
        </h2>

        <div className="flex flex-wrap items-center justify-end gap-2">

          {/* TOMBOL EXCEL */}
          <button
            type="button"
            onClick={() => handleUnduh('excel')}
            className="gwo-button inline-flex items-center gap-2 rounded-xl bg-[#F01E2C] px-4 py-3 text-xs font-semibold text-white hover:bg-red-700"
          >
            <FiFileText size={16} />
            Unduh Excel
          </button>

          {/* TOMBOL CSV */}
          <button
            ref={tombolCSVRef}
            type="button"
            aria-expanded={menuTerbuka}
            aria-haspopup="menu"
            onClick={() => setMenuTerbuka((prev) => !prev)}
            className="gwo-button inline-flex items-center gap-2 rounded-xl border border-[#303030] bg-[#171717] px-4 py-3 text-xs font-semibold text-[#B8B8B8] hover:border-[#F01E2C]/60 hover:text-white"
          >
            <FiDownload size={16} />

            CSV

            <FiChevronDown
              size={14}
              className={`transition-transform duration-300 ${
                menuTerbuka ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* DROPDOWN CSV */}
      {menuTerbuka &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{
              position: 'fixed',
              top: posisiMenu.top,
              right: posisiMenu.right,
              width: 'min(224px, calc(100vw - 24px))',
              zIndex: 99999,
            }}
            className="overflow-hidden rounded-xl border border-[#303030] bg-[#171717] p-2 shadow-2xl shadow-black/50 animate-[fadeUp_0.2s_ease-out_both]"
          >
            {pilihanCSV.map((item) => (
              <button
                key={item.value}
                type="button"
                role="menuitem"
                onClick={() => handleUnduh(item.value)}
                disabled={formatAktif === item.value}
                className="gwo-button flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-xs text-[#B8B8B8] hover:bg-[#242424] hover:text-white disabled:opacity-50"
              >
                <FiFileText
                  size={15}
                  className="shrink-0 text-[#F01E2C]"
                />

                {formatAktif === item.value
                  ? 'Menyiapkan...'
                  : item.label}
              </button>
            ))}
          </div>,
          document.body,
        )}

      <p className="text-xs text-[#888888]">
        Analisis pemasukan dan rincian transaksi layanan.
      </p>

      {/* KARTU PENDAPATAN */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">

        {/* PENDAPATAN LUNAS */}
        <div className="gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-3 transition-all duration-300 hover:border-green-500/30 sm:p-5">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <p className="text-[10px] leading-snug text-[#888888] sm:text-xs">
                Pendapatan Lunas
              </p>

              <h3 className="mt-2 break-words text-base font-bold text-white transition-colors duration-300 group-hover:text-green-400 sm:text-2xl">
                {formatRupiah(totalLunas)}
              </h3>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-400 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
              <FiDollarSign size={19} />
            </div>
          </div>
        </div>

        {/* PENDAPATAN BELUM LUNAS */}
        <div className="gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-3 transition-all duration-300 hover:border-yellow-500/30 sm:p-5">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <p className="text-[10px] leading-snug text-[#888888] sm:text-xs">
                Belum Lunas
              </p>

              <h3 className="mt-2 break-words text-base font-bold text-white transition-colors duration-300 group-hover:text-yellow-400 sm:text-2xl">
                {formatRupiah(totalBelumLunas)}
              </h3>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
              <FiCreditCard size={19} />
            </div>
          </div>
        </div>

      </div>

      {/* GRAFIK PENDAPATAN */}
      <GrafikPendapatan data={data} />

      {/* RINCIAN METODE PEMBAYARAN */}
      <div className="gwo-card space-y-4 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-white">
          Rincian Metode Pembayaran
        </h3>

        {metode.map((item) => (
          <div key={item.nama} className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-[#B8B8B8]">
                {item.nama}
              </span>

              <span className="font-medium text-white">
                {formatRupiah(item.total)}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-[#292929]">
              <div
                className="h-full rounded-full bg-[#F01E2C] transition-all duration-500"
                style={{
                  width: `${totalLunas ? (item.total / totalLunas) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* TABEL PENDAPATAN */}
      <TabelPendapatan data={data} />

    </section>
  )
}

export default LaporanPendapatan
