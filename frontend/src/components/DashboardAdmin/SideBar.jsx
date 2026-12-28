
import {
  FiGrid,
  FiCalendar,
  FiImage,
  FiInfo,
  FiFileText,
  FiLogOut,
  FiX,
  FiShoppingBag,
  FiDollarSign,
} from 'react-icons/fi'

function SideBar({
  menuAktif,
  setMenuAktif,
  sidebarOpen,
  setSidebarOpen,
}) {
  const menuItems = [
    { nama: 'Dashboard', icon: FiGrid },
    { nama: 'Kelola Booking Pelanggan', icon: FiShoppingBag },
    { nama: 'Kelola Jadwal', icon: FiCalendar },
    { nama: 'Kelola Cash', icon: FiDollarSign },
    { nama: 'Kelola Galeri', icon: FiImage },
    { nama: 'Kelola Informasi', icon: FiInfo },
    { nama: 'Buku Laporan', icon: FiFileText },
  ]

  const handlePilihMenu = (namaMenu) => {
    setMenuAktif(namaMenu)
    setSidebarOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={() => setSidebarOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-all duration-500 ease-in-out lg:hidden ${
          sidebarOpen
            ? 'visible opacity-100'
            : 'invisible opacity-0'
        }`}
      />

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#292929] bg-[#151515]/90 shadow-2xl shadow-black/20 backdrop-blur-2xl transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:bg-[#151515] lg:shadow-none lg:backdrop-blur-none ${
          sidebarOpen
            ? 'translate-x-0 opacity-100'
            : '-translate-x-full opacity-95'
        }`}
      >
        {/* HEADER SIDEBAR */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#292929] px-6">
          <div className="transition-transform duration-500 ease-out">
            <h2 className="text-lg font-extrabold tracking-wide text-white">
              GO WORKOUT
            </h2>

            <p className="mt-0.5 text-[9px] tracking-[2px] text-fit-red">
              KEDIRI | ADMIN
            </p>
          </div>

          {/* TOMBOL CLOSE */}
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="gwo-button group rounded-lg p-2 text-[#AAAAAA] transition-all duration-300 ease-in-out hover:bg-[#292929] hover:text-[#F01E2C] active:bg-[#292929] active:text-[#F01E2C]"
            aria-label="Tutup sidebar"
          >
            <FiX
              size={20}
              className="transition-transform duration-500 ease-in-out group-hover:rotate-90 group-active:rotate-90"
            />
          </button>
        </div>

        {/* MENU */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#666666]">
            Menu Utama
          </p>

          {menuItems.map((item, index) => {
            const Icon = item.icon
            const aktif = menuAktif === item.nama

            return (
              <button
                key={item.nama}
                type="button"
                onClick={() => handlePilihMenu(item.nama)}
                style={{
                  transitionDelay: sidebarOpen
                    ? `${index * 35}ms`
                    : '0ms',
                }}
                aria-current={aktif ? 'page' : undefined}
                className={`gwo-button group relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-left text-xs font-medium ${
                  sidebarOpen
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-2 opacity-90'
                } ${
                  aktif
                    ? 'bg-fit-red text-white shadow-lg shadow-red-950/20'
                    : 'text-[#999999] hover:translate-x-1 hover:bg-[#222222] hover:text-white'
                }`}
              >
                {/* ICON */}
                <Icon
                  size={18}
                  className={`shrink-0 transition-all duration-300 ease-out ${
                    aktif
                      ? 'scale-105'
                      : 'group-hover:scale-110 group-hover:text-fit-red'
                  }`}
                />

                {/* LABEL */}
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  {item.nama}
                </span>
              </button>
            )
          })}
        </nav>

        {/* ADMIN PROFILE / LOGOUT */}
        <div className="shrink-0 border-t border-[#292929] p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#202020] p-3 transition-all duration-300 hover:bg-[#262626]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-fit-red text-xs font-bold text-white transition-transform duration-300 hover:scale-105">
              A
            </div>

            <div>
              <p className="text-xs font-semibold text-white">
                Administrator
              </p>

              <p className="mt-1 text-[10px] text-[#777777]">
                Admin Go Workout
              </p>
            </div>
          </div>

          {/* LOGOUT */}
          <button
            type="button"
            onClick={() => {
              window.location.href = '/'
            }}
            className="gwo-button group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-xs font-medium text-[#AAAAAA] hover:translate-x-1 hover:bg-red-500/10 hover:text-fit-red"
          >
            <FiLogOut
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />

            <span>Keluar</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default SideBar
