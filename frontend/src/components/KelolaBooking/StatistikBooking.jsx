
import {
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiXCircle,
} from 'react-icons/fi'

function StatistikBooking({ booking }) {
  const statistik = [
    {
      judul: 'Total Booking',
      jumlah: booking.length,
      icon: FiShoppingBag,
      warna: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      judul: 'Menunggu Konfirmasi',
      jumlah: booking.filter(
        (item) => item.status === 'Menunggu Konfirmasi'
      ).length,
      icon: FiClock,
      warna: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      judul: 'Dikonfirmasi',
      jumlah: booking.filter(
        (item) => item.status === 'Dikonfirmasi'
      ).length,
      icon: FiCheckCircle,
      warna: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      judul: 'Dibatalkan',
      jumlah: booking.filter(
        (item) => item.status === 'Dibatalkan'
      ).length,
      icon: FiXCircle,
      warna: 'text-red-400',
      bg: 'bg-red-500/10',
    },
  ]

  return (
    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      {statistik.map((item, index) => {
        const Icon = item.icon

        return (
          <div
            key={item.judul}
            style={{ animationDelay: `${index * 100}ms` }}
            className="animate-[fadeUp_0.6s_ease-out_both]"
          >
            <div className="gwo-card group h-full rounded-2xl border border-[#292929] bg-[#171717] p-3 sm:p-5">
              <div className="flex items-center justify-between gap-2 sm:gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] leading-snug text-[#888888] sm:text-xs">
                    {item.judul}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white transition-colors duration-300 group-hover:text-fit-red sm:text-2xl">
                    {item.jumlah}
                  </h3>
                </div>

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
  )
}

export default StatistikBooking
