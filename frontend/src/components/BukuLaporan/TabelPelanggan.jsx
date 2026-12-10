
import { useMemo, useState } from 'react'
import { FiSearch } from 'react-icons/fi'

function formatTanggal(tanggal) {
  return new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function TabelPelanggan({ data = [] }) {
  const [pencarian, setPencarian] = useState('')

  const hasilFilter = useMemo(
    () =>
      data.filter((item) =>
        `${item.nama} ${item.whatsapp} ${item.program} ${item.kecamatan}`
          .toLowerCase()
          .includes(pencarian.toLowerCase()),
      ),
    [data, pencarian],
  )

  return (
    <div className="gwo-card space-y-4 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white">
            Daftar Pelanggan
          </h3>
          <p className="mt-1 text-xs text-[#888888]">
            Rincian pelanggan berdasarkan periode terpilih.
          </p>
        </div>

        <span className="rounded-lg bg-[#101010] px-3 py-2 text-xs text-[#B8B8B8]">
          {hasilFilter.length} pelanggan
        </span>
      </div>

      <div className="relative">
        <FiSearch
          size={16}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]"
        />
        <input
          type="text"
          value={pencarian}
          onChange={(e) => setPencarian(e.target.value)}
          placeholder="Cari nama, program, atau kecamatan..."
          className="h-11 w-full rounded-xl border border-[#303030] bg-[#101010] pl-11 pr-4 text-xs text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] sm:text-sm"
        />
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead>
            <tr className="border-b border-[#303030] text-[#888888]">
              <th className="px-3 py-3 font-medium">Nama Pelanggan</th>
              <th className="px-3 py-3 font-medium">WhatsApp</th>
              <th className="px-3 py-3 font-medium">Gender</th>
              <th className="px-3 py-3 font-medium">Program</th>
              <th className="px-3 py-3 font-medium">Kecamatan</th>
              <th className="px-3 py-3 font-medium">Tanggal Bergabung</th>
            </tr>
          </thead>

          <tbody>
            {hasilFilter.map((item) => (
              <tr
                key={item.id}
                className="border-b border-[#292929] text-[#B8B8B8] transition-colors duration-200 hover:bg-[#202020]"
              >
                <td className="whitespace-nowrap px-3 py-4 font-medium text-white">
                  {item.nama}
                </td>
                <td className="whitespace-nowrap px-3 py-4">{item.whatsapp}</td>
                <td className="whitespace-nowrap px-3 py-4">{item.gender}</td>
                <td className="whitespace-nowrap px-3 py-4">{item.program}</td>
                <td className="whitespace-nowrap px-3 py-4">{item.kecamatan}</td>
                <td className="whitespace-nowrap px-3 py-4">
                  {formatTanggal(item.tanggal)}
                </td>
              </tr>
            ))}

            {hasilFilter.length === 0 && (
              <tr>
                <td colSpan="6" className="px-3 py-10 text-center text-[#777777]">
                  Tidak ada pelanggan yang ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TabelPelanggan
