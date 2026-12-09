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
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statistik.map((item, index) => {
        const Icon = item.icon

        return (
          <div
            key={item.judul}
            style={{ animationDelay: `${index * 100}ms` }}
            className="animate-[fadeUp_0.6s_ease-out_both]"
          >
            <div className="gwo-card group rounded-2xl border border-[#292929] bg-[#171717] p-5 hover:border-[#F01E2C]/50 hover:bg-[#1F1718]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#888888]">
                    {item.judul}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-fit-red">
                    {item.jumlah}
                  </h3>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} ${item.warna} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <Icon size={21} />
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
