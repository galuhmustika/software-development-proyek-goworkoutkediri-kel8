
import { FiUsers, FiUserPlus } from 'react-icons/fi'
import TabelPelanggan from './TabelPelanggan'

function LaporanPelanggan({ data = [] }) {
  const perempuan = data.filter(
    (item) => item.gender === 'Perempuan',
  ).length

  const lakiLaki = data.filter(
    (item) => item.gender === 'Laki-laki',
  ).length

  const personal = data.filter(
    (item) => item.program === 'Personal Home',
  ).length

  const group = data.filter(
    (item) => item.program === 'Group Home',
  ).length

  const ringkasan = [
    {
      label: 'Pelanggan Perempuan',
      nilai: perempuan,
      warna: 'bg-pink-500/10 text-pink-400',
      hover: 'hover:border-pink-500/30',
      hoverText: 'group-hover:text-pink-400',
    },
    {
      label: 'Pelanggan Laki-laki',
      nilai: lakiLaki,
      warna: 'bg-blue-500/10 text-blue-400',
      hover: 'hover:border-blue-500/30',
      hoverText: 'group-hover:text-blue-400',
    },
    {
      label: 'Personal Home',
      nilai: personal,
      warna: 'bg-[#F01E2C]/10 text-[#F01E2C]',
      hover: 'hover:border-[#F01E2C]/30',
      hoverText: 'group-hover:text-[#F01E2C]',
    },
    {
      label: 'Group Home',
      nilai: group,
      warna: 'bg-purple-500/10 text-purple-400',
      hover: 'hover:border-purple-500/30',
      hoverText: 'group-hover:text-purple-400',
    },
  ]

  return (
    <section className="space-y-4 animate-[fadeUp_0.4s_ease-out_both]">

      {/* JUDUL */}
      <div>
        <h2 className="text-lg font-bold text-white sm:text-xl">
          Laporan Pelanggan
        </h2>

        <p className="mt-1 text-xs text-[#888888]">
          Informasi pelanggan dan program latihan yang dipilih.
        </p>
      </div>

      {/* KARTU STATISTIK PELANGGAN */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {ringkasan.map((item) => (
          <div
            key={item.label}
            className={`gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-3 transition-all duration-300 sm:p-5 ${item.hover}`}
          >
            <div className="flex items-center justify-between gap-2 sm:gap-3">

              {/* INFORMASI */}
              <div className="min-w-0">
                <p className="text-[10px] leading-snug text-[#888888] sm:text-xs">
                  {item.label}
                </p>

                <p
                  className={`mt-2 text-base font-bold text-white transition-colors duration-300 sm:text-2xl ${item.hoverText}`}
                >
                  {item.nilai}
                </p>
              </div>

              {/* IKON */}
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${item.warna} transition-transform duration-300 group-hover:scale-110`}
              >
                <FiUsers size={19} />
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* RINGKASAN JUMLAH PELANGGAN */}
      <div className="gwo-card rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-6">
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
            <FiUserPlus size={20} />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-[#888888]">
              Pelanggan dalam periode terpilih
            </p>

            <p className="mt-1 text-xl font-bold text-white">
              {data.length} pelanggan
            </p>
          </div>

        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#888888]">
          Angka di atas merupakan jumlah data pelanggan yang tercatat
          dalam rentang tanggal yang dipilih.
        </p>
      </div>

      {/* TABEL PELANGGAN */}
      <TabelPelanggan data={data} />

    </section>
  )
}

export default LaporanPelanggan
