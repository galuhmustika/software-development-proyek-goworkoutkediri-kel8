import { FiSearch, FiX } from 'react-icons/fi'

function FilterCash({
  pencarian,
  setPencarian,
  status,
  setStatus,
}) {
  return (
    <div className="gwo-card mb-5 rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777777]"
            size={18}
          />

          <input
            type="text"
            value={pencarian}
            onChange={(e) => setPencarian(e.target.value)}
            placeholder="Cari nama pelanggan atau ID booking..."
            className="w-full rounded-xl border border-[#333333] bg-[#0D0D0D] py-3 pl-10 pr-10 text-xs text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] sm:text-sm"
          />

          {pencarian && (
            <button
              type="button"
              onClick={() => setPencarian('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] transition-colors hover:text-white"
              aria-label="Hapus pencarian"
            >
              <FiX size={17} />
            </button>
          )}
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded-xl border border-[#333333] bg-[#0D0D0D] px-3 py-3 text-xs text-white outline-none transition-colors focus:border-[#F01E2C] sm:w-52 sm:text-sm"
        >
          <option value="Semua">Semua Status</option>
          <option value="Belum Dibayar">Belum Dibayar</option>
          <option value="Cicilan">Dalam Cicilan</option>
          <option value="Lunas">Lunas</option>
        </select>
      </div>
    </div>
  )
}

export default FilterCash
