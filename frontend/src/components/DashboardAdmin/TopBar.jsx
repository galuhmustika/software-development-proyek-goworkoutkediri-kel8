
import { useState, useEffect, useRef } from 'react'

import {
  FiMenu,
  FiBell,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiInbox,
  FiArrowRight,
} from 'react-icons/fi'

// DATA CONTOH NOTIFIKASI
const dataNotifikasiAwal = [
  {
    id: 1,
    nama: 'Andi Pratama',
    program: 'Personal Home',
    jadwal: '08 Des 2026 · 07.00',
    waktu: 'Baru saja',
    dibaca: false,
  },
  {
    id: 2,
    nama: 'Siti Rahma',
    program: 'Group Home',
    jadwal: '08 Des 2026 · 09.00',
    waktu: '5 menit yang lalu',
    dibaca: false,
  },
  {
    id: 3,
    nama: 'Budi Santoso',
    program: 'Personal Home',
    jadwal: '07 Des 2026 · 19.30',
    waktu: 'Kemarin',
    dibaca: true,
  },
]

function TopBar({
  menuAktif,
  sidebarOpen,
  setSidebarOpen,
  setMenuAktif,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [notifikasi, setNotifikasi] = useState(dataNotifikasiAwal)

  const dropdownRef = useRef(null)

  const jumlahBelumDibaca = notifikasi.filter(
    (item) => !item.dibaca
  ).length

  // MENUTUP DROPDOWN KETIKA KLIK DI LUAR
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [])

  // TANDAI SATU NOTIFIKASI SUDAH DIBACA
  const tandaiDibaca = (id) => {
    setNotifikasi((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, dibaca: true }
          : item
      )
    )
  }

  // TANDAI SEMUA SUDAH DIBACA
  const tandaiSemuaDibaca = () => {
    setNotifikasi((prev) =>
      prev.map((item) => ({
        ...item,
        dibaca: true,
      }))
    )
  }

  // BUKA MENU KELOLA BOOKING
  const bukaMenuBooking = () => {
    setDropdownOpen(false)

    if (setMenuAktif) {
      setMenuAktif('Kelola Booking Pelanggan')
    }
  }

  // BUKA DETAIL BOOKING
  const bukaDetailBooking = (item) => {
    tandaiDibaca(item.id)
    bukaMenuBooking()
  }

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#292929] bg-[#111111]/95 px-4 backdrop-blur-xl sm:px-7 lg:px-9">

      {/* LEFT */}
      <div className="flex min-w-0 items-center gap-3">

        {/* TOGGLE SIDEBAR */}
        <div
          className={`shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${
            sidebarOpen
              ? 'pointer-events-none w-0 -translate-x-3 scale-75 opacity-0'
              : 'w-10 translate-x-0 scale-100 opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="group flex h-10 w-10 items-center justify-center rounded-lg p-2 text-[#BBBBBB] transition-colors duration-300 hover:bg-[#252525] hover:text-fit-red active:bg-[#252525] active:text-fit-red"
            aria-label="Buka sidebar"
            aria-hidden={sidebarOpen}
            tabIndex={sidebarOpen ? -1 : 0}
            title="Buka sidebar"
          >
            <FiMenu
              size={22}
              className="transition-colors duration-300 group-hover:text-fit-red group-active:text-fit-red"
            />
          </button>
        </div>

        {/* PAGE TITLE */}
        <div className="min-w-0 animate-[fadeUp_0.35s_ease-out_both]">
          <p className="truncate text-sm font-semibold text-white">
            GO WORKOUT KEDIRI
          </p>

          <p className="mt-1 truncate text-[10px] text-[#777777]">
            Pengelolaan | Admin
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">

        {/* NOTIFICATION */}
        <div className="relative" ref={dropdownRef}>

          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="relative rounded-xl border border-[#303030] bg-[#1A1A1A] p-2.5 text-[#AAAAAA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F01E2C]/40 hover:bg-[#252525] hover:text-white active:scale-95"
            aria-label={`Notifikasi, ${jumlahBelumDibaca} belum dibaca`}
            aria-expanded={dropdownOpen}
            title="Notifikasi"
          >
            <FiBell
              size={18}
              className={
                jumlahBelumDibaca > 0
                  ? 'animate-[bellRing_2s_ease-in-out_infinite]'
                  : ''
              }
            />

            {/* BADGE JUMLAH */}
            {jumlahBelumDibaca > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-[#111111] bg-fit-red px-1 text-[9px] font-bold text-white">
                {jumlahBelumDibaca > 9 ? '9+' : jumlahBelumDibaca}
              </span>
            )}
          </button>

          {/* DROPDOWN */}
          {dropdownOpen && (
            <div className="absolute right-[-24px] top-[calc(100%+14px)] z-50 w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[#303030] bg-[#171717] shadow-2xl shadow-black/40 animate-in fade-in slide-in-from-top-2 duration-200 sm:right-0">

              {/* HEADER DROPDOWN */}
              <div className="flex items-center justify-between border-b border-[#303030] px-4 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Notifikasi
                  </h3>

                  <p className="mt-1 text-[10px] text-[#888888]">
                    {jumlahBelumDibaca} notifikasi belum dibaca
                  </p>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F01E2C]/10 text-fit-red">
                  <FiBell size={17} />
                </div>
              </div>

              {/* TANDAI SEMUA */}
              {notifikasi.length > 0 && jumlahBelumDibaca > 0 && (
                <div className="flex justify-end border-b border-[#292929] px-4 py-2">
                  <button
                    type="button"
                    onClick={tandaiSemuaDibaca}
                    className="flex items-center gap-1.5 text-[10px] font-medium text-fit-red transition-all duration-300 hover:text-red-400 active:scale-95"
                  >
                    <FiCheckCircle size={12} />
                    Tandai semua dibaca
                  </button>
                </div>
              )}

              {/* LIST NOTIFIKASI */}
              <div className="max-h-[380px] overflow-y-auto">
                {notifikasi.length > 0 ? (
                  notifikasi.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => bukaDetailBooking(item)}
                      className={`group flex w-full gap-3 border-b border-[#292929] px-4 py-4 text-left transition-all duration-300 hover:bg-[#222222] active:bg-[#292929] ${
                        !item.dibaca ? 'bg-[#F01E2C]/[0.04]' : ''
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 ${
                          item.dibaca
                            ? 'bg-[#252525] text-[#888888]'
                            : 'bg-[#F01E2C]/10 text-fit-red'
                        }`}
                      >
                        <FiCalendar size={17} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-white">
                            Booking Baru
                          </p>

                          {!item.dibaca && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-fit-red" />
                          )}
                        </div>

                        <p className="mt-1 text-[11px] leading-relaxed text-[#BBBBBB]">
                          <span className="font-semibold text-white">
                            {item.nama}
                          </span>{' '}
                          melakukan booking {item.program}.
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="flex items-center gap-1 text-[10px] text-[#888888]">
                            <FiClock size={11} />
                            {item.jadwal}
                          </span>
                        </div>

                        <p className="mt-1.5 text-[10px] text-[#777777]">
                          {item.waktu}
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
                    <FiInbox size={30} className="text-[#555555]" />

                    <p className="mt-3 text-xs font-medium text-white">
                      Belum ada notifikasi
                    </p>

                    <p className="mt-1 text-[10px] text-[#777777]">
                      Notifikasi booking baru akan muncul di sini.
                    </p>
                  </div>
                )}
              </div>

              {/* FOOTER */}
              <div className="border-t border-[#303030] p-3">
                <button
                  type="button"
                  onClick={bukaMenuBooking}
                  className="group flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent py-2.5 text-center text-[11px] font-semibold text-fit-red transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#F01E2C]/20 hover:bg-[#F01E2C]/10 hover:text-red-400 active:translate-y-0 active:scale-[0.98] active:bg-[#F01E2C]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F01E2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
                >
                  <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
                    Lihat Kelola Booking
                  </span>

                  <FiArrowRight
                    size={14}
                    className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="hidden h-8 w-px bg-[#333333] sm:block" />

        {/* ADMIN PROFILE */}
        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold text-white">
            Administrator
          </p>

          <p className="mt-1 text-[10px] text-[#777777]">
            Admin
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-fit-red text-xs font-bold text-white">
          A
        </div>
      </div>
    </header>
  )
}

export default TopBar
