import {
  FiDollarSign,
  FiClock,
  FiRefreshCw,
  FiCheckCircle,
} from 'react-icons/fi'

function StatistikCash({ transaksi = [] }) {
  const statistik = [
    {
      judul: 'Total Transaksi',
      jumlah: transaksi.length,
      icon: FiDollarSign,
      warna: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      judul: 'Belum Dibayar',
      jumlah: transaksi.filter(
        (item) => item.statusPembayaran === 'Belum Dibayar'
      ).length,
      icon: FiClock,
      warna: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      judul: 'Dalam Cicilan',
      jumlah: transaksi.filter(
        (item) => item.statusPembayaran === 'Cicilan'
      ).length,
      icon: FiRefreshCw,
      warna: 'text-orange-400',
      bg: 'bg-orange-500/10',
    },
    {
      judul: 'Lunas',
      jumlah: transaksi.filter(
        (item) => item.statusPembayaran === 'Lunas'
      ).length,
      icon: FiCheckCircle,
      warna: 'text-green-400',
      bg: 'bg-green-500/10',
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
            <div className="gwo-card group h-full min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-3 sm:p-5">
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
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.warna} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-11 sm:w-11`}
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

export default StatistikCash
