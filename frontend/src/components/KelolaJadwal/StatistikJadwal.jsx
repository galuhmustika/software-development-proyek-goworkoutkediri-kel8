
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
    <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statistik.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.judul}
            className="group rounded-2xl border border-white/5 bg-[#1F1F1F] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F01E2C]/30 hover:shadow-lg hover:shadow-black/20"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[#B8B8B8]">
                  {item.judul}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-[#F5F5F5]">
                  {item.jumlah}
                </h3>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bgIcon}`}
              >
                <Icon className={`text-xl ${item.warna}`} />
              </div>
            </div>

            <p className="mt-4 text-xs text-[#888888]">
              {item.keterangan}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default StatistikJadwal
