
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

import {
  FiSearch,
  FiMoreHorizontal,
  FiArrowUpRight,
  FiCheckCircle,
  FiInbox,
  FiShoppingBag,
} from 'react-icons/fi'

function TabelPesanan({
  pesananTerbaru = [],
  getStatusStyle,
  setMenuAktif,
  onKonfirmasiPesanan,
}) {
  const [kataKunci, setKataKunci] = useState('')
  const [menuTerbuka, setMenuTerbuka] = useState(null)

  // PENCARIAN NAMA DAN ID PESANAN
  const pesananTersaring = pesananTerbaru.filter((pesanan) => {
    const kata = kataKunci.toLowerCase().trim()

    return (
      pesanan.nama?.toLowerCase().includes(kata) ||
      String(pesanan.id).toLowerCase().includes(kata)
    )
  })

  // CEK STATUS PESANAN
  const menungguKonfirmasi = (status) =>
    status === 'Menunggu Konfirmasi'

  // TUTUP MENU SAAT SCROLL ATAU UKURAN LAYAR BERUBAH
  useEffect(() => {
    if (!menuTerbuka) return

    const tutupMenu = () => setMenuTerbuka(null)

    window.addEventListener('scroll', tutupMenu, true)
    window.addEventListener('resize', tutupMenu)

    return () => {
      window.removeEventListener('scroll', tutupMenu, true)
      window.removeEventListener('resize', tutupMenu)
    }
  }, [menuTerbuka])

  // BUKA HALAMAN KELOLA BOOKING
  const bukaKelolaBooking = () => {
    setMenuTerbuka(null)

    setTimeout(() => {
      setMenuAktif?.('Kelola Booking Pelanggan')
    }, 150)
  }

  // KONFIRMASI BOOKING LANGSUNG
  const konfirmasiBooking = (pesanan) => {
    if (!onKonfirmasiPesanan) return

    onKonfirmasiPesanan(pesanan.id)
    setMenuTerbuka(null)
  }

  // BUKA MENU DENGAN POSISI OTOMATIS
  const bukaMenuAksi = (event, pesanan) => {
    if (menuTerbuka?.pesanan.id === pesanan.id) {
      setMenuTerbuka(null)
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()

    const lebarMenu = 208
    const jumlahAksi = menungguKonfirmasi(pesanan.status) ? 2 : 1
    const tinggiMenu = jumlahAksi * 44 + 12
    const batasLayar = 12
    const jarak = 8

    // POSISI HORIZONTAL
    let left = rect.right - lebarMenu

    left = Math.max(
      batasLayar,
      Math.min(
        left,
        window.innerWidth - lebarMenu - batasLayar
      )
    )

    // POSISI VERTIKAL
    let top = rect.bottom + jarak

    if (top + tinggiMenu > window.innerHeight - batasLayar) {
      top = rect.top - tinggiMenu - jarak
    }

    top = Math.max(
      batasLayar,
      Math.min(
        top,
        window.innerHeight - tinggiMenu - batasLayar
      )
    )

    setMenuTerbuka({
      pesanan,
      top,
      left,
    })
  }

  // MENU TITIK TIGA
  const MenuAksi = ({ pesanan }) => {
    const terbuka = menuTerbuka?.pesanan.id === pesanan.id

    return (
      <button
        type="button"
        onClick={(event) => bukaMenuAksi(event, pesanan)}
        className={`relative z-10 rounded-lg p-2 transition-all duration-300 active:scale-90 ${
          terbuka
            ? 'bg-[#F01E2C]/10 text-fit-red'
            : 'text-[#777777] hover:bg-[#F01E2C]/10 hover:text-fit-red'
        }`}
        aria-label={`Pilihan pesanan ${pesanan.nama}`}
        aria-expanded={terbuka}
      >
        <FiMoreHorizontal size={20} />
      </button>
    )
  }

  // STYLE STATUS
  const statusStyle = (status) =>
    getStatusStyle?.(status) ||
    'border-[#444444] bg-[#333333] text-[#B8B8B8]'

  return (
    <div className="md:animate-[fadeUp_0.7s_ease-out_0.3s_both]">

      {/* KARTU TABEL PESANAN */}
      <section className="gwo-card group overflow-visible rounded-2xl border border-[#292929] bg-[#171717] transition-all duration-300 hover:border-[#F01E2C]/70">

        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#292929] px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-white transition-all duration-300 group-hover:translate-x-1">
              Pesanan Terbaru
            </h2>

            <p className="mt-1 text-xs text-[#888888] transition-transform duration-300 group-hover:translate-x-1">
              Ringkasan booking pelanggan terbaru
            </p>
          </div>

          {/* LIHAT SEMUA - DESKTOP */}
          <button
            type="button"
            onClick={bukaKelolaBooking}
            className="gwo-button group/button hidden items-center gap-2 rounded-lg border border-[#383838] px-4 py-2 text-xs font-medium text-white transition-all duration-300 hover:border-fit-red hover:bg-fit-red hover:text-white hover:shadow-lg hover:shadow-[#F01E2C]/20 md:flex"
          >
            <span className="transition-transform duration-300 group-hover/button:translate-x-0.5">
              Lihat Semua
            </span>

            <FiArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />
          </button>
        </div>

        {/* SEARCH FULL WIDTH */}
        <div className="border-b border-[#292929] px-5 py-4 sm:px-6">
          <div className="flex w-full items-center gap-3 rounded-xl border border-[#333333] bg-[#202020] px-4 transition-all duration-300 focus-within:border-fit-red/60 focus-within:shadow-md focus-within:shadow-red-950/10">
            <FiSearch
              className="shrink-0 text-[#777777]"
              size={18}
            />

            <input
              type="text"
              value={kataKunci}
              onChange={(event) => {
                setKataKunci(event.target.value)
                setMenuTerbuka(null)
              }}
              placeholder="Cari nama pelanggan atau ID pesanan..."
              className="w-full bg-transparent py-3 text-xs text-white outline-none placeholder:text-[#777777]"
            />
          </div>
        </div>

        {/* TABLE DESKTOP */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[1100px] text-left">
            <thead>
              <tr className="border-b border-[#292929] text-[11px] uppercase tracking-wider text-[#777777]">
                <th className="px-6 py-4 font-medium">Pelanggan</th>
                <th className="px-4 py-4 font-medium">Program</th>
                <th className="px-4 py-4 font-medium">Pelatih</th>
                <th className="px-4 py-4 font-medium">Jadwal</th>
                <th className="px-4 py-4 font-medium">Total Biaya</th>
                <th className="px-4 py-4 font-medium">Metode Pembayaran</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4 text-center font-medium">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {pesananTersaring.length > 0 ? (
                pesananTersaring.map((pesanan) => (
                  <tr
                    key={pesanan.id}
                    className="border-b border-[#292929] last:border-0 transition-all duration-300 hover:bg-[#F01E2C]/[0.06]"
                  >
                    {/* PELANGGAN */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#303030] text-xs font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-fit-red">
                          {pesanan.inisial ||
                            (pesanan.nama || '?')
                              .slice(0, 2)
                              .toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-white transition-transform duration-300 hover:translate-x-1">
                            {pesanan.nama}
                          </p>

                          <p className="mt-1 text-[10px] text-[#777777]">
                            {pesanan.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* PROGRAM */}
                    <td className="px-4 py-4 text-xs text-[#B8B8B8]">
                      {pesanan.program || '-'}
                    </td>

                    {/* PELATIH */}
                    <td className="px-4 py-4 text-xs text-[#B8B8B8]">
                      {pesanan.pelatih || '-'}
                    </td>

                    {/* JADWAL */}
                    <td className="whitespace-nowrap px-4 py-4 text-xs text-[#B8B8B8]">
                      {pesanan.jadwal || '-'}
                    </td>

                    {/* TOTAL BIAYA */}
                    <td className="whitespace-nowrap px-4 py-4 text-xs font-semibold text-white">
                      {pesanan.totalBiaya || pesanan.harga || '-'}
                    </td>

                    {/* METODE PEMBAYARAN */}
                    <td className="px-4 py-4">
                      <span className="inline-flex whitespace-nowrap rounded-lg border border-[#383838] bg-[#222222] px-3 py-1.5 text-[10px] font-medium text-[#DDDDDD]">
                        {pesanan.metodePembayaran || '-'}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td className="px-4 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-medium ${statusStyle(pesanan.status)}`}
                      >
                        {pesanan.status}
                      </span>
                    </td>

                    {/* MENU AKSI */}
                    <td className="px-4 py-4 text-center">
                      <div className="flex justify-center">
                        <MenuAksi pesanan={pesanan} />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-14 text-center">
                    <div className="flex flex-col items-center">
                      <FiInbox size={32} className="text-[#555555]" />

                      <p className="mt-3 text-sm font-medium text-white">
                        Pesanan tidak ditemukan
                      </p>

                      <p className="mt-1 text-xs text-[#777777]">
                        Coba gunakan nama atau ID pesanan yang lain.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ORDER CARDS MOBILE */}
        <div className="divide-y divide-[#292929] md:hidden">
          {pesananTersaring.length > 0 ? (
            pesananTersaring.map((pesanan) => (
              <div key={pesanan.id}>
                <div className="gwo-card group/card space-y-3 p-4 transition-all duration-300 hover:bg-[#1D1D1D] active:bg-[#222222]">

                  {/* IDENTITAS PELANGGAN */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#303030] text-xs font-bold text-white transition-all duration-300 group-hover/card:bg-fit-red group-hover/card:scale-105">
                      {pesanan.inisial ||
                        (pesanan.nama || '?')
                          .slice(0, 2)
                          .toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white transition-transform duration-300 group-hover/card:translate-x-1">
                        {pesanan.nama}
                      </p>

                      <p className="mt-1 text-[10px] text-[#777777]">
                        {pesanan.id}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-medium ${statusStyle(pesanan.status)}`}
                    >
                      {pesanan.status}
                    </span>

                    {/* MENU TITIK TIGA MOBILE */}
                    <MenuAksi pesanan={pesanan} />
                  </div>

                  {/* DETAIL PESANAN */}
                  <div className="grid grid-cols-2 gap-3 border-t border-[#303030] pt-3 text-xs">
                    <div>
                      <p className="text-[#777777]">Program</p>
                      <p className="mt-1 text-[#DDDDDD]">
                        {pesanan.program || '-'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[#777777]">Pelatih</p>
                      <p className="mt-1 text-[#DDDDDD]">
                        {pesanan.pelatih || '-'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[#777777]">Jadwal</p>
                      <p className="mt-1 text-[#DDDDDD]">
                        {pesanan.jadwal || '-'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[#777777]">Metode Pembayaran</p>
                      <p className="mt-1 text-[#DDDDDD]">
                        {pesanan.metodePembayaran || '-'}
                      </p>
                    </div>
                  </div>

                  {/* TOTAL BIAYA */}
                  <div className="flex items-center justify-between rounded-xl border border-[#333333] bg-[#202020] px-4 py-3 transition-all duration-300 group-hover/card:border-[#F01E2C]/40">
                    <p className="text-xs text-[#888888]">
                      Total Biaya
                    </p>

                    <p className="text-sm font-bold text-fit-red">
                      {pesanan.totalBiaya || pesanan.harga || '-'}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center px-5 py-12 text-center">
              <FiInbox size={32} className="text-[#555555]" />

              <p className="mt-3 text-sm font-medium text-white">
                Pesanan tidak ditemukan
              </p>

              <p className="mt-1 text-xs text-[#777777]">
                Coba gunakan nama atau ID pesanan yang lain.
              </p>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="border-t border-[#292929] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-center text-[10px] text-[#777777] sm:text-left">
              Menampilkan {pesananTersaring.length} dari {pesananTerbaru.length} pesanan
            </p>

            {/* LIHAT SEMUA - KHUSUS HP */}
            <button
              type="button"
              onClick={bukaKelolaBooking}
              className="gwo-button group/mobile flex w-full items-center justify-center gap-2 rounded-xl border border-[#383838] bg-[#202020] px-4 py-3.5 text-xs font-semibold text-white transition-all duration-300 ease-out hover:border-fit-red hover:bg-fit-red hover:text-white active:scale-[0.96] active:border-fit-red active:bg-fit-red active:shadow-lg active:shadow-[#F01E2C]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fit-red focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717] md:hidden"
            >
              <span className="transition-transform duration-300 group-active/mobile:-translate-x-0.5">
                Lihat Semua
              </span>

              <FiArrowUpRight
                size={16}
                className="transition-transform duration-300 ease-out group-active/mobile:translate-x-1 group-active/mobile:-translate-y-0.5"
              />
            </button>

          </div>
        </div>
      </section>

      {/* DROPDOWN GLOBAL */}
      {menuTerbuka &&
        createPortal(
          <>
            {/* BACKDROP */}
            <button
              type="button"
              aria-label="Tutup menu aksi"
              className="fixed inset-0 z-[9998] cursor-default"
              onClick={() => setMenuTerbuka(null)}
            />

            {/* MENU POPUP */}
            <div
              className="fixed z-[9999] w-52 overflow-hidden rounded-xl border border-[#353535] bg-[#1C1C1C] py-1.5 shadow-2xl shadow-black/50 animate-[fadeUp_0.2s_ease-out_both]"
              style={{
                top: menuTerbuka.top,
                left: menuTerbuka.left,
              }}
            >
              {menungguKonfirmasi(menuTerbuka.pesanan.status) && (
                <button
                  type="button"
                  onClick={() =>
                    konfirmasiBooking(menuTerbuka.pesanan)
                  }
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-emerald-400 transition-all duration-200 hover:bg-emerald-500/10"
                >
                  <FiCheckCircle size={16} />
                  Konfirmasi Pesanan
                </button>
              )}

              <button
                type="button"
                onClick={bukaKelolaBooking}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-[#CCCCCC] transition-all duration-200 hover:bg-[#2A2A2A] hover:text-white"
              >
                <FiShoppingBag size={16} />
                Kelola Booking
              </button>
            </div>
          </>,
          document.body
        )}
    </div>
  )
}

export default TabelPesanan
