function FilterGaleri({
  filterAktif,
  tanggalDipilih,
  onUbahFilter,
  onUbahTanggal,
}) {
  const daftarFilter = [
    { id: 'semua', label: 'Semua' },
    { id: 'terbaru', label: 'Terbaru' },
    { id: 'terlama', label: 'Terlama' },
    { id: 'tanggal', label: 'Pilih Tanggal' },
  ]

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center gap-2 md:gap-3">
        {daftarFilter.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => onUbahFilter(filter.id)}
            className={`gwo-button rounded-full px-5 py-2.5 text-xs font-medium md:text-sm ${
              filterAktif === filter.id
                ? 'bg-fit-red text-white'
                : 'bg-[#1F1F1F] text-[#B8B8B8] hover:bg-[#333333] hover:text-white active:bg-fit-red active:text-white'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {filterAktif === 'tanggal' && (
        <div className="mb-7 max-w-xs">
          <label
            htmlFor="tanggal-upload"
            className="mb-2 block text-sm text-[#B8B8B8]"
          >
            Pilih tanggal upload
          </label>

          <input
            id="tanggal-upload"
            type="date"
            value={tanggalDipilih}
            onChange={(e) => onUbahTanggal(e.target.value)}
            className="w-full rounded-xl border border-[#333333] bg-[#1F1F1F] px-4 py-3 text-sm text-white outline-none transition focus:border-fit-red"
          />
        </div>
      )}
    </>
  )
}

export default FilterGaleri
