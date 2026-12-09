
import {
  FiCalendar,
  FiCheckCircle,
  FiUsers,
  FiXCircle,
} from 'react-icons/fi'

function StatistikJadwal({ jadwal = [] }) {
  const dataJadwal = Array.isArray(jadwal) ? jadwal : []

  const totalSesi = dataJadwal.length

  const sesiTersedia = dataJadwal.filter(
    (item) =>
      item.status === 'Aktif' &&
      Number(item.jumlahBooking || 0) < Number(item.kuota || 0)
  ).length

  const sesiPenuh = dataJadwal.filter(
    (item) =>
      item.status === 'Aktif' &&
      Number(item.jumlahBooking || 0) >= Number(item.kuota || 0)
  ).length

  const sesiNonaktif = dataJadwal.filter(
    (item) => item.status !== 'Aktif'
  ).length

  const statistik = [
    {
      judul: 'Total Sesi',
      jumlah: totalSesi,
      keterangan: 'Seluruh sesi terdaftar',
      icon: FiCalendar,
      warna: 'text-blue-400',
      bgIcon: 'bg-blue-500/10',
    },
    {
      judul: 'Sesi Tersedia',
      jumlah: sesiTersedia,
      keterangan: 'Masih bisa dibooking',
      icon: FiCheckCircle,
      warna: 'text-green-400',
      bgIcon: 'bg-green-500/10',
    },
    {
      judul: 'Sesi Penuh',
      jumlah: sesiPenuh,
      keterangan: 'Kuota sudah terpenuhi',
      icon: FiUsers,
      warna: 'text-red-400',
      bgIcon: 'bg-red-500/10',
    },
    {
      judul: 'Sesi Nonaktif',
      jumlah: sesiNonaktif,
      keterangan: 'Tidak tersedia untuk booking',
      icon: FiXCircle,
      warna: 'text-gray-400',
      bgIcon: 'bg-gray-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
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
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.bgIcon} ${item.warna} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-11 sm:w-11`}
                >
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-2 text-[9px] leading-relaxed text-[#777777] sm:mt-3 sm:text-xs">
                {item.keterangan}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default StatistikJadwal
