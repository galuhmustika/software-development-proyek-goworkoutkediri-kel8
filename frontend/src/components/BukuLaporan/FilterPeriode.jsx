
import { FiCalendar, FiFilter } from 'react-icons/fi'

function FilterPeriode({
  tanggalMulai,
  tanggalAkhir,
  onTanggalMulaiChange,
  onTanggalAkhirChange,
}) {
  const inputStyle =
    'h-11 w-full rounded-xl border border-[#303030] bg-[#101010] px-3 text-xs text-white outline-none transition-all duration-300 hover:border-[#F01E2C]/50 hover:bg-[#1A1717] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/20 [color-scheme:dark] sm:text-sm'

  return (
    <div className="gwo-card space-y-4 rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-5">
      {/* HEADER */}
      <div className="flex items-center gap-2">
        <FiFilter className="text-[#F01E2C]" size={18} />

        <div>
          <h2 className="text-sm font-semibold text-white sm:text-base">
            Filter Periode Laporan
          </h2>

          <p className="mt-1 text-xs text-[#888888]">
            Pilih rentang tanggal untuk melihat data laporan.
          </p>
        </div>
      </div>

      {/* FILTER TANGGAL */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* TANGGAL MULAI */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs text-[#999999]">
            <FiCalendar size={14} />
            Tanggal Mulai
          </label>

          <input
            type="date"
            value={tanggalMulai}
            max={tanggalAkhir || undefined}
            onChange={(e) => onTanggalMulaiChange(e.target.value)}
            className={inputStyle}
          />
        </div>

        {/* TANGGAL AKHIR */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs text-[#999999]">
            <FiCalendar size={14} />
            Tanggal Akhir
          </label>

          <input
            type="date"
            value={tanggalAkhir}
            min={tanggalMulai || undefined}
            onChange={(e) => onTanggalAkhirChange(e.target.value)}
            className={inputStyle}
          />
        </div>
      </div>
    </div>
  )
}

export default FilterPeriode
