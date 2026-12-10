
import {
  FiSearch,
  FiCalendar,
  FiFilter,
} from 'react-icons/fi'

function FilterGaleri({
  pencarian,
  setPencarian,
  tanggal,
  setTanggal,
  urutan,
  setUrutan,
}) {
  const inputStyle =
    'h-12 w-full rounded-xl border border-[#292929] bg-[#171717] text-xs text-white outline-none transition-all duration-300 placeholder:text-[#666666] hover:-translate-y-0.5 hover:border-[#F01E2C]/50 hover:bg-[#1F1718] hover:shadow-lg hover:shadow-[#F01E2C]/5 focus:-translate-y-0.5 focus:border-[#F01E2C] focus:bg-[#1F1718] focus:ring-2 focus:ring-[#F01E2C]/10 sm:text-sm'

  return (
    <div className="space-y-3">

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_210px_190px]">

        {/* PENCARIAN */}
        <div
          className="min-w-0 animate-[fadeUp_0.6s_ease-out_both]"
          style={{ animationDelay: '100ms' }}
        >
          <div className="group relative">
            <FiSearch
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#777777] transition-colors duration-300 group-focus-within:text-[#F01E2C]"
            />

            <input
              type="text"
              value={pencarian}
              onChange={(e) => setPencarian(e.target.value)}
              placeholder="Cari judul atau caption foto..."
              className={`${inputStyle} pl-11 pr-4`}
            />
          </div>
        </div>

        {/* FILTER TANGGAL */}
        <div
          className="animate-[fadeUp_0.6s_ease-out_both]"
          style={{ animationDelay: '200ms' }}
        >
          <div className="group relative">
            <FiCalendar
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#888888] transition-colors duration-300 group-focus-within:text-[#F01E2C]"
            />

            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className={`${inputStyle} pl-11 pr-3 text-[#B8B8B8] [color-scheme:dark]`}
              title="Filter tanggal upload"
            />
          </div>
        </div>

        {/* PENGURUTAN */}
        <div
          className="animate-[fadeUp_0.6s_ease-out_both]"
          style={{ animationDelay: '300ms' }}
        >
          <div className="group relative">
            <FiFilter
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#888888] transition-colors duration-300 group-focus-within:text-[#F01E2C]"
            />

            <select
              value={urutan}
              onChange={(e) => setUrutan(e.target.value)}
              className={`${inputStyle} appearance-none pl-11 pr-4 text-[#B8B8B8]`}
            >
              <option value="terbaru">Terbaru</option>
              <option value="terlama">Terlama</option>
              <option value="judul-az">Judul A–Z</option>
              <option value="judul-za">Judul Z–A</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  )
}

export default FilterGaleri
