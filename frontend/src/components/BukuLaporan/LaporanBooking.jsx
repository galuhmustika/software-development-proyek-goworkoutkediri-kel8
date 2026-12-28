
import {
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiXCircle,
} from 'react-icons/fi'

import TabelBooking from './TabelBooking'

function LaporanBooking({ data = [] }) {
  const statistik = [
    {
      judul: 'Total Booking',
      jumlah: data.length,
      icon: FiShoppingBag,
      warna: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      judul: 'Menunggu Konfirmasi',
      jumlah: data.filter(
        (item) => item.status === 'Menunggu Konfirmasi',
      ).length,
      icon: FiClock,
      warna: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      judul: 'Dikonfirmasi',
      jumlah: data.filter(
        (item) => item.status === 'Dikonfirmasi',
      ).length,
      icon: FiCheckCircle,
      warna: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      judul: 'Dibatalkan',
      jumlah: data.filter(
        (item) => item.status === 'Dibatalkan',
      ).length,
      icon: FiXCircle,
      warna: 'text-red-400',
      bg: 'bg-red-500/10',
    },
  ]

  return (
    <section className="space-y-4 animate-[fadeUp_0.4s_ease-out_both]">

      {/* JUDUL */}
      <div>
        <h2 className="text-lg font-bold text-white sm:text-xl">
          Laporan Booking
        </h2>

        <p className="mt-1 text-xs text-[#888888]">
          Rincian aktivitas dan status pemesanan layanan.
        </p>
      </div>

      {/* STATISTIK BOOKING */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {statistik.map((item, index) => {
          const Icon = item.icon

          return (
            <div
              key={item.judul}
              style={{ animationDelay: `${index * 100}ms` }}
              className="animate-[fadeUp_0.6s_ease-out_both]"
            >
              <div className="gwo-card group h-full rounded-2xl border border-[#292929] bg-[#171717] p-3 transition-all duration-300 hover:border-[#F01E2C]/30 sm:p-5">
                <div className="flex items-center justify-between gap-2 sm:gap-3">

                  {/* INFORMASI */}
                  <div className="min-w-0">
                    <p className="text-[10px] leading-snug text-[#888888] sm:text-xs">
                      {item.judul}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#F01E2C] sm:text-2xl">
                      {item.jumlah}
                    </h3>
                  </div>

                  {/* IKON */}
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${item.bg} ${item.warna} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon size={19} />
                  </div>

                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* TABEL BOOKING */}
      <TabelBooking data={data} />

    </section>
  )
}

export default LaporanBooking
