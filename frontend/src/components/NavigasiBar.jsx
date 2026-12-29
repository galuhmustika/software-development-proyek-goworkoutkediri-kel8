import { useState, useEffect, useRef } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

function NavigasiBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // DAFTAR MENU NAVBAR
  const menuItems = [
    { name: 'Beranda', href: '/' },
    { name: 'Program', href: '/program' },
    { name: 'Galeri', href: '/galeri' },
    { name: 'Informasi Layanan', href: '/informasi-layanan' },
  ]

  // MENENTUKAN MENU AKTIF
  const getActiveMenu = () => {
    const pathname = window.location.pathname
    const hash = window.location.hash

    if (pathname === '/program') return '/program'
    if (pathname === '/galeri') return '/galeri'
    if (pathname === '/informasi-layanan') return '/informasi-layanan'
    if (hash === '#informasi') return '/informasi-layanan'

    return '/'
  }

  const [activeMenu, setActiveMenu] = useState(getActiveMenu)

  const menuRefs = useRef({})
  const containerRef = useRef(null)

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
  })

  // MENYIMPAN MENU SEBELUMNYA
  useEffect(() => {
    const menuSebelumnya = sessionStorage.getItem('menuSebelumnya')
    const menuSekarang = getActiveMenu()

    if (menuSebelumnya && menuSebelumnya !== menuSekarang) {
      setActiveMenu(menuSebelumnya)

      requestAnimationFrame(() => {
        const elemenSebelumnya = menuRefs.current[menuSebelumnya]

        if (elemenSebelumnya) {
          setIndicator({
            left: elemenSebelumnya.offsetLeft,
            width: elemenSebelumnya.offsetWidth,
            visible: true,
          })

          requestAnimationFrame(() => {
            setActiveMenu(menuSekarang)
          })
        } else {
          setActiveMenu(menuSekarang)
        }
      })
    }

    sessionStorage.setItem('menuSebelumnya', menuSekarang)
  }, [])

  // MENGHITUNG POSISI UNDERLINE
  useEffect(() => {
    const updateIndicator = () => {
      const activeElement = menuRefs.current[activeMenu]

      if (activeElement && containerRef.current) {
        setIndicator({
          left: activeElement.offsetLeft,
          width: activeElement.offsetWidth,
          visible: true,
        })
      }
    }

    updateIndicator()

    window.addEventListener('resize', updateIndicator)

    return () => {
      window.removeEventListener('resize', updateIndicator)
    }
  }, [activeMenu])

  // MENANGANI PERUBAHAN HALAMAN
  useEffect(() => {
    const handleLocationChange = () => {
      setActiveMenu(getActiveMenu())
    }

    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('hashchange', handleLocationChange)

    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('hashchange', handleLocationChange)
    }
  }, [])

  // NAVIGASI MENU
  const handleMenuClick = () => {
    sessionStorage.setItem('menuSebelumnya', activeMenu)
    setMenuOpen(false)
  }

  // STYLE MENU DESKTOP
  const getMenuClass = (href) => {
    const isActive = activeMenu === href

    return `gwo-link relative py-2 text-sm font-medium ${
      isActive
        ? 'text-fit-red'
        : 'text-white hover:text-fit-red active:text-fit-red'
    }`
  }

  return (
    <nav className="absolute inset-x-0 top-0 z-50 text-white">

      {/* MOBILE & DESKTOP NAVBAR */}
      <div
        className={`relative mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-4 md:px-5 lg:px-6 ${
          menuOpen
            ? 'hidden lg:flex'
            : 'py-1.5 sm:py-2 md:py-2.5 lg:py-4'
        }`}
      >

        {/* LOGO */}
        <a
          href="/"
          onClick={handleMenuClick}
          className="gwo-button flex min-w-0 items-center rounded-lg"
        >
          <img
            src="/logo_goworkout.jpeg"
            alt="Logo Go Work Out Kediri"
            className="h-8 w-auto shrink-0 object-contain sm:h-9 md:h-10 lg:h-14"
          />

          <div className="ml-1.5 flex min-w-0 flex-col sm:ml-2">
            <span className="text-[10px] font-extrabold uppercase leading-tight tracking-wide text-white sm:text-xs md:text-sm lg:text-base">
              Go Work Out Kediri
            </span>

            <span className="mt-0.5 text-[8px] font-medium tracking-wider text-gray-soft sm:text-[9px] md:text-[10px] lg:text-xs">
              by Coach Elle
            </span>
          </div>
        </a>

        {/* MENU DESKTOP */}
        <div className="hidden items-center gap-8 lg:flex">

          <div
            ref={containerRef}
            className="relative flex items-center gap-8"
          >
            {menuItems.map((item) => (
              <a
                key={item.name}
                ref={(el) => {
                  menuRefs.current[item.href] = el
                }}
                href={item.href}
                onClick={handleMenuClick}
                className={getMenuClass(item.href)}
              >
                {item.name}
              </a>
            ))}

            {/* ANIMASI UNDERLINE */}
            <span
              className={`pointer-events-none absolute bottom-0 h-[2px] rounded-full bg-fit-red transition-all duration-500 ease-in-out ${
                indicator.visible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                left: indicator.left,
                width: indicator.width,
              }}
            />
          </div>

          {/* LOGIN ADMIN DESKTOP */}
          <a
            href="/admin/login"
            className="gwo-link text-sm font-medium text-white hover:text-fit-red active:text-fit-red"
          >
            Login Admin
          </a>

          {/* BOOK NOW DESKTOP */}
          <a
            href="/booking"
            className="gwo-button rounded-full bg-fit-red px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/10 hover:bg-red-700 active:bg-red-800"
          >
            BOOK NOW
          </a>

        </div>

        {/* HAMBURGER MOBILE */}
        <button
          type="button"
          className="gwo-button flex items-center justify-center rounded-lg p-2 text-white hover:text-gray-300 active:bg-white/10 lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Buka menu"
          aria-expanded={menuOpen}
        >
          <FiMenu size={20} />
        </button>
      </div>

      {/* MOBILE FULL OVERLAY */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] min-h-screen bg-black/60 px-5 pb-6 pt-3 backdrop-blur-md lg:hidden">

          {/* CLOSE BUTTON */}
          <div className="flex w-full justify-end">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="gwo-button flex items-center justify-center rounded-lg p-2 text-white hover:text-gray-300 active:bg-white/10"
              aria-label="Tutup menu"
            >
              <FiX size={22} />
            </button>
          </div>

          {/* LIST MENU MOBILE */}
          <div className="mt-3 flex flex-col items-start gap-3">

            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={handleMenuClick}
                className={`gwo-link relative rounded-md py-2 text-sm font-medium ${
                  activeMenu === item.href
                    ? 'text-fit-red after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-fit-red'
                    : 'text-white hover:text-fit-red active:text-fit-red'
                }`}
              >
                {item.name}
              </a>
            ))}

            {/* LOGIN ADMIN MOBILE */}
            <a
              href="/admin/login"
              onClick={() => setMenuOpen(false)}
              className="gwo-link rounded-md py-2 text-sm font-medium text-white hover:text-fit-red active:text-fit-red"
            >
              Login Admin
            </a>

            {/* BOOK NOW MOBILE */}
            <a
              href="/booking"
              onClick={() => setMenuOpen(false)}
              className="gwo-button mt-2 w-full rounded-full bg-fit-red px-5 py-2.5 text-center text-sm font-bold text-white hover:bg-red-700 active:bg-red-800"
            >
              BOOK NOW
            </a>

          </div>
        </div>
      )}
    </nav>
  )
}

export default NavigasiBar
