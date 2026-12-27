
import { useEffect, useRef, useState } from 'react'
import {
  FiClock,
  FiActivity,
} from 'react-icons/fi'

function InfoAktivitas({ bookingMenunggu = 0 }) {
  const containerRef = useRef(null)
  const [terlihat, setTerlihat] = useState(false)

  useEffect(() => {
    const elemen = containerRef.current

    if (!elemen) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTerlihat(true)
          observer.unobserve(elemen)
        }
      },
      {
        threshold: 0.15,
      }
    )

    observer.observe(elemen)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="mt-6 grid gap-4 lg:grid-cols-2"
    >
      {/* PERLU KONFIRMASI */}
      <div
        className={`gwo-card group flex items-start gap-4 rounded-2xl border border-[#292929] bg-[#171717] p-5
          before:content-none after:content-none
          transition-all duration-700 ease-out
          hover:border-amber-500/30 hover:bg-[#1B1B1B]
          hover:shadow-lg hover:shadow-amber-500/[0.04]
          active:scale-[0.98] active:border-amber-500/40
          ${
            terlihat
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-8 scale-[0.97] opacity-0'
          }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-active:scale-90">
          <FiClock size={21} />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white transition-colors duration-300 group-hover:text-amber-400">
            Perlu Konfirmasi
          </h3>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] transition-colors duration-300 group-hover:text-[#AAAAAA]">
            Ada{' '}
            <span className="font-semibold text-amber-400">
              {Number(bookingMenunggu) || 0} pesanan
            </span>{' '}
            yang menunggu konfirmasi admin.
            Periksa booking agar jadwal pelanggan dapat diproses.
          </p>
        </div>
      </div>

      {/* AKTIVITAS LAYANAN */}
      <div
        className={`gwo-card group flex items-start gap-4 rounded-2xl border border-[#292929] bg-[#171717] p-5
          before:content-none after:content-none
          transition-all duration-700 ease-out
          hover:border-[#F01E2C]/30 hover:bg-[#1B1B1B]
          hover:shadow-lg hover:shadow-red-500/[0.04]
          active:scale-[0.98] active:border-[#F01E2C]/40
          ${
            terlihat
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-8 scale-[0.97] opacity-0'
          }`}
        style={{
          transitionDelay: terlihat ? '150ms' : '0ms',
        }}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-active:scale-90">
          <FiActivity size={21} />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white transition-colors duration-300 group-hover:text-fit-red">
            Aktivitas Layanan
          </h3>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] transition-colors duration-300 group-hover:text-[#AAAAAA]">
            Pantau booking, jadwal pelatih, dan dokumentasi
            kegiatan Go Work Out Kediri melalui menu pengelolaan.
          </p>
        </div>
      </div>
    </div>
  )
}

export default InfoAktivitas
