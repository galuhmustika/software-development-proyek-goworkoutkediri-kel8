
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

import {
  FiSearch,
  FiMoreHorizontal,
  FiEye,
  FiEdit2,
  FiCheck,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiShoppingBag,
  FiCreditCard,
  FiInbox,
} from 'react-icons/fi'

function TabelBooking({
  booking = [],
  pencarian = '',
  setPencarian,
  filterAktif = 'Semua',
  setFilterAktif,
  onDetail,
  onEdit,
  onKonfirmasi,
  onBatalkan,
}) {
  const [menuTerbuka, setMenuTerbuka] = useState(null)
  const [halaman, setHalaman] = useState(1)

  const jumlahPerHalaman = 8

  const filterStatus = [
    'Semua',
    'Menunggu Konfirmasi',
    'Dikonfirmasi',
    'Selesai',
    'Dibatalkan',
  ]

  useEffect(() => {
    setHalaman(1)
    setMenuTerbuka(null)
  }, [pencarian, filterAktif])

  // TUTUP MENU SAAT HALAMAN DI-SCROLL ATAU UKURAN LAYAR BERUBAH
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

  // FILTER PENCARIAN DAN STATUS
  const bookingTersaring = booking.filter((item) => {
    const kataKunci = pencarian.toLowerCase().trim()

    const cocokPencarian =
      (item.nama || '').toLowerCase().includes(kataKunci) ||
      (item.id || '').toLowerCase().includes(kataKunci) ||
      (item.whatsapp || '').toLowerCase().includes(kataKunci)

    const cocokStatus =
      filterAktif === 'Semua' || item.status === filterAktif

    return cocokPencarian && cocokStatus
  })

  // PAGINATION
  const totalHalaman = Math.max(
    1,
    Math.ceil(bookingTersaring.length / jumlahPerHalaman)
  )

  const halamanAktif = Math.min(halaman, totalHalaman)

  const dataHalaman = bookingTersaring.slice(
    (halamanAktif - 1) * jumlahPerHalaman,
    halamanAktif * jumlahPerHalaman
  )

  const halamanSebelumnya = () => {
    setHalaman((prev) => Math.max(1, prev - 1))
    setMenuTerbuka(null)
  }

  const halamanBerikutnya = () => {
    setHalaman((prev) => Math.min(totalHalaman, prev + 1))
    setMenuTerbuka(null)
  }

  const ubahFilter = (status) => {
    setFilterAktif(status)
    setHalaman(1)
    setMenuTerbuka(null)
  }

  // STYLE STATUS
  const getStatusStyle = (status) => {
    const style = {
      'Menunggu Konfirmasi':
        'border-amber-500/20 bg-amber-500/10 text-amber-400',
      Dikonfirmasi:
        'border-blue-500/20 bg-blue-500/10 text-blue-400',
      Selesai:
        'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
      Dibatalkan:
        'border-red-500/20 bg-red-500/10 text-red-400',
    }

    return (
      style[status] ||
      'border-[#444444] bg-[#333333] text-[#B8B8B8]'
    )
  }

  // BUKA MENU DENGAN POSISI YANG MENYESUAIKAN LAYAR
  const bukaMenuAksi = (event, item) => {
    if (menuTerbuka?.item.id === item.id) {
      setMenuTerbuka(null)
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()

    const lebarMenu = 208
    const tinggiItem = 44

    const jumlahAksi =
      2 +
      (item.status === 'Menunggu Konfirmasi' ? 1 : 0) +
      (['Menunggu Konfirmasi', 'Dikonfirmasi'].includes(item.status)
        ? 1
        : 0)

    const tinggiMenu = jumlahAksi * tinggiItem + 12
    const jarak = 8
    const batasLayar = 12

    // POSISI HORIZONTAL
    let left = rect.right - lebarMenu

    left = Math.max(
      batasLayar,
      Math.min(left, window.innerWidth - lebarMenu - batasLayar)
    )

    // POSISI VERTIKAL
    let top = rect.bottom + jarak

    if (
      top + tinggiMenu >
      window.innerHeight - batasLayar
    ) {
      top = rect.top - tinggiMenu - jarak
    }

    // JAGA AGAR MENU TETAP DI DALAM LAYAR
    top = Math.max(
      batasLayar,
      Math.min(top, window.innerHeight - tinggiMenu - batasLayar)
    )

    setMenuTerbuka({
      item,
      top,
      left,
    })
  }

  // TOMBOL TITIK TIGA
  const MenuAksi = ({ item }) => {
    const terbuka = menuTerbuka?.item.id === item.id

    return (
      <button
        type="button"
        onClick={(event) => bukaMenuAksi(event, item)}
        className={`relative z-10 rounded-lg p-2 transition-all duration-300 active:scale-90 ${
          terbuka
            ? 'bg-[#F01E2C]/10 text-fit-red'
            : 'text-[#777777] hover:bg-[#F01E2C]/10 hover:text-fit-red'
        }`}
        aria-label={`Aksi booking ${item.id}`}
        aria-expanded={terbuka}
      >
        <FiMoreHorizontal size={20} />
      </button>
    )
  }

  // KARTU BOOKING MOBILE
  const KartuBooking = ({ item, index }) => (
    <div
      key={item.id}
    >
      <div className="gwo-card group/card space-y-3 rounded-xl border border-[#292929] bg-[#1B1B1B] p-4 transition-all duration-300 hover:border-[#F01E2C]/50 active:bg-[#222222]">

        {/* IDENTITAS DAN STATUS */}
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#303030] text-xs font-bold text-white transition-all duration-300 group-hover/card:scale-105 group-hover/card:bg-fit-red">
            {item.inisial ||
              (item.nama || '?').slice(0, 2).toUpperCase()}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white transition-transform duration-300 group-hover/card:translate-x-1">
              {item.nama}
            </p>

            <p className="mt-1 text-[10px] text-[#777777]">
              {item.id}
            </p>
          </div>

          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[9px] font-medium ${getStatusStyle(item.status)}`}
          >
            {item.status}
          </span>

          <MenuAksi item={item} />
        </div>

        {/* INFORMASI BOOKING */}
        <div className="grid grid-cols-2 gap-3 border-t border-[#303030] pt-3 text-xs">
          <div>
            <p className="text-[#777777]">Program</p>
            <p className="mt-1 text-[#DDDDDD]">
              {item.program || '-'}
            </p>
          </div>

          <div>
            <p className="text-[#777777]">Pelatih</p>
            <p className="mt-1 text-[#DDDDDD]">
              {item.pelatih || '-'}
            </p>
          </div>

          <div>
            <p className="text-[#777777]">Jadwal</p>
            <p className="mt-1 text-[#DDDDDD]">
              {item.jadwal || '-'}
            </p>
          </div>

          <div>
            <p className="text-[#777777]">Metode Pembayaran</p>
            <p className="mt-1 flex items-center gap-1.5 text-[#DDDDDD]">
              <FiCreditCard size={13} className="text-fit-red" />
              {item.metodePembayaran || '-'}
            </p>
          </div>
        </div>

        {/* TOTAL BIAYA */}
        <div className="flex items-center justify-between rounded-xl border border-[#333333] bg-[#202020] px-4 py-3 transition-all duration-300 group-hover/card:border-[#F01E2C]/40">
          <p className="text-xs text-[#888888]">
            Total Biaya
          </p>

          <p className="text-sm font-bold text-fit-red">
            {item.totalBiaya || '-'}
          </p>
        </div>

        {/* TOMBOL DETAIL DAN EDIT */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onDetail?.(item)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#353535] py-2.5 text-xs text-[#CCCCCC] transition-all duration-300 hover:border-fit-red hover:bg-fit-red/10 hover:text-white active:scale-[0.98]"
          >
            <FiEye size={14} />
            Detail
          </button>

          <button
            type="button"
            onClick={() => onEdit?.(item)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F01E2C]/10 py-2.5 text-xs text-fit-red transition-all duration-300 hover:bg-[#F01E2C] hover:text-white active:scale-[0.98]"
          >
            <FiEdit2 size={14} />
            Edit
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <section className="md:animate-[fadeUp_0.7s_ease-out_0.3s_both]">
      <div className="gwo-card group overflow-visible rounded-2xl border border-[#292929] bg-[#171717] transition-all duration-300 hover:border-[#F01E2C]/70">

        {/* HEADER */}
        <div className="flex flex-col gap-3 border-b border-[#292929] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-base font-bold text-white transition-all duration-300 group-hover:translate-x-1 sm:text-lg">
              Daftar Booking Pelanggan
            </h2>

            <p className="mt-1 text-xs text-[#777777] transition-transform duration-300 group-hover:translate-x-1">
              Kelola dan pantau seluruh pesanan pelanggan.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg bg-[#222222] px-3 py-2 text-xs text-[#B8B8B8]">
            <FiShoppingBag size={14} />
            {bookingTersaring.length} booking ditemukan
          </div>
        </div>

        {/* FILTER STATUS */}
        <div className="border-b border-[#292929] px-4 pt-4 sm:px-6">
          <div className="flex gap-5 overflow-x-auto">
            {filterStatus.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => ubahFilter(status)}
                className={`relative shrink-0 pb-3 text-xs transition-colors duration-200 ${
                  filterAktif === status
                    ? 'font-semibold text-fit-red'
                    : 'text-[#888888] hover:text-fit-red'
                }`}
              >
                {status}

                {filterAktif === status && (
                  <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-fit-red" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* SEARCH */}
        <div className="border-b border-[#292929] px-5 py-4 sm:px-6">
          <div className="flex w-full items-center gap-3 rounded-xl border border-[#333333] bg-[#202020] px-4 transition-all duration-300 focus-within:border-fit-red/60 focus-within:shadow-md focus-within:shadow-red-950/10">
            <FiSearch
              className="shrink-0 text-[#777777]"
              size={18}
            />

            <input
              type="text"
              value={pencarian}
              onChange={(event) =>
                setPencarian?.(event.target.value)
              }
              placeholder="Cari nama, ID booking, atau WhatsApp..."
              className="w-full bg-transparent py-3 text-xs text-white outline-none placeholder:text-[#777777]"
            />
          </div>
        </div>

        {/* TABEL DESKTOP */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[1250px] text-left">
            <thead>
              <tr className="border-b border-[#292929] text-[11px] uppercase tracking-wider text-[#777777]">
                <th className="px-5 py-4 font-medium">ID Booking</th>
                <th className="px-5 py-4 font-medium">Pelanggan</th>
                <th className="px-5 py-4 font-medium">Program & Pelatih</th>
                <th className="px-5 py-4 font-medium">Jadwal</th>
                <th className="px-5 py-4 font-medium">Metode Pembayaran</th>
                <th className="px-5 py-4 font-medium">Total Biaya</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-center font-medium">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {dataHalaman.length > 0 ? (
                dataHalaman.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-[#292929] last:border-0 transition-all duration-300 hover:bg-[#F01E2C]/[0.06]"
                  >
                    <td className="px-5 py-4 text-xs font-medium text-fit-red">
                      {item.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-xs font-semibold text-white transition-transform duration-300 hover:translate-x-1">
                        {item.nama}
                      </p>

                      <p className="mt-1 text-[10px] text-[#777777]">
                        {item.whatsapp}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-xs text-[#DDDDDD]">
                        {item.program || '-'}
                      </p>

                      <p className="mt-1 text-[10px] text-[#777777]">
                        {item.pelatih || '-'}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs text-[#CCCCCC]">
                      {item.jadwal || '-'}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#383838] bg-[#222222] px-3 py-2 text-[11px] font-medium text-[#DDDDDD]">
                        <FiCreditCard size={13} className="text-fit-red" />
                        {item.metodePembayaran || '-'}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs font-bold text-fit-red">
                      {item.totalBiaya || '-'}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-medium ${getStatusStyle(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <div className="flex justify-center">
                        <MenuAksi item={item} />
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
                        Booking tidak ditemukan
                      </p>

                      <p className="mt-1 text-xs text-[#777777]">
                        Coba gunakan kata kunci atau filter status lainnya.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* KARTU MOBILE */}
        <div className="divide-y divide-[#292929] md:hidden">
          {dataHalaman.length > 0 ? (
            dataHalaman.map((item, index) => (
              <KartuBooking
                key={item.id}
                item={item}
                index={index}
              />
            ))
          ) : (
            <div className="flex flex-col items-center px-5 py-12 text-center">
              <FiInbox size={32} className="text-[#555555]" />

              <p className="mt-3 text-sm font-medium text-white">
                Booking tidak ditemukan
              </p>

              <p className="mt-1 text-xs text-[#777777]">
                Coba gunakan kata kunci atau filter status lainnya.
              </p>
            </div>
          )}
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col gap-3 border-t border-[#292929] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-[10px] text-[#777777]">
            Menampilkan{' '}
            {bookingTersaring.length === 0
              ? 0
              : (halamanAktif - 1) * jumlahPerHalaman + 1}
            {' - '}
            {Math.min(
              halamanAktif * jumlahPerHalaman,
              bookingTersaring.length
            )}
            {' dari '}
            {bookingTersaring.length} booking
          </p>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={halamanSebelumnya}
              disabled={halamanAktif <= 1}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#333333] bg-transparent text-[#999999] transition-colors duration-300 hover:bg-[#262626] hover:text-[#DDDDDD] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman sebelumnya"
            >
              <FiChevronLeft size={17} />
            </button>

            <span className="min-w-[115px] rounded-lg border border-[#303030] bg-[#101010] px-3 py-2 text-center text-[11px] text-[#B8B8B8]">
              Halaman {halamanAktif} dari {totalHalaman}
            </span>

            <button
              type="button"
              onClick={halamanBerikutnya}
              disabled={
                halamanAktif >= totalHalaman ||
                bookingTersaring.length === 0
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#333333] bg-transparent text-[#999999] transition-colors duration-300 hover:bg-[#262626] hover:text-[#DDDDDD] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman berikutnya"
            >
              <FiChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* DROPDOWN GLOBAL - TIDAK TERPOTONG OLEH TABEL ATAU KARTU */}
      {menuTerbuka &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Tutup menu aksi"
              className="fixed inset-0 z-[9998] cursor-default"
              onClick={() => setMenuTerbuka(null)}
            />

            <div
              className="fixed z-[9999] w-52 overflow-hidden rounded-xl border border-[#353535] bg-[#1C1C1C] py-1.5 shadow-2xl shadow-black/50 animate-[fadeUp_0.2s_ease-out_both]"
              style={{
                top: menuTerbuka.top,
                left: menuTerbuka.left,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  const item = menuTerbuka.item
                  setMenuTerbuka(null)
                  onDetail?.(item)
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-[#CCCCCC] transition-all duration-200 hover:bg-[#2A2A2A] hover:text-white"
              >
                <FiEye size={16} />
                Lihat Detail
              </button>

              <button
                type="button"
                onClick={() => {
                  const item = menuTerbuka.item
                  setMenuTerbuka(null)
                  onEdit?.(item)
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-[#CCCCCC] transition-all duration-200 hover:bg-[#F01E2C]/10 hover:text-white"
              >
                <FiEdit2 size={16} />
                Edit Data Pelanggan
              </button>

              {menuTerbuka.item.status === 'Menunggu Konfirmasi' && (
                <button
                  type="button"
                  onClick={() => {
                    const item = menuTerbuka.item
                    setMenuTerbuka(null)
                    onKonfirmasi?.(item)
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-emerald-400 transition-all duration-200 hover:bg-emerald-500/10"
                >
                  <FiCheck size={16} />
                  Konfirmasi Booking
                </button>
              )}

              {['Menunggu Konfirmasi', 'Dikonfirmasi'].includes(
                menuTerbuka.item.status
              ) && (
                <button
                  type="button"
                  onClick={() => {
                    const item = menuTerbuka.item
                    setMenuTerbuka(null)
                    onBatalkan?.(item)
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-red-400 transition-all duration-200 hover:bg-red-500/10"
                >
                  <FiX size={16} />
                  Batalkan Booking
                </button>
              )}
            </div>
          </>,
          document.body
        )}
    </section>
  )
}

export default TabelBooking
