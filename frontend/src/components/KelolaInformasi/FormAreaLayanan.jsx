
import {
  FiMapPin,
  FiSave,
  FiRefreshCw,
} from 'react-icons/fi'

function FormAreaLayanan({
  data,
  onChange,
  onSave,
  saving = false,
}) {
  const handleSimpan = (e) => {
    e.preventDefault()

    if (onSave) {
      onSave()
    }
  }

  return (
    <form
      onSubmit={handleSimpan}
      className="gwo-card space-y-5 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6"
    >
      {/* HEADER KARTU */}
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F01E2C]/10 text-[#F01E2C]">
          <FiMapPin size={21} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Area Layanan
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] sm:text-sm">
            Atur informasi wilayah dan cakupan layanan Go Workout Kediri.
          </p>
        </div>
      </div>

      {/* INPUT AREA LAYANAN */}
      <div className="space-y-2">
        <label
          htmlFor="areaLayanan"
          className="text-sm font-medium text-[#F5F5F5]"
        >
          Deskripsi Area Layanan
        </label>

        <textarea
          id="areaLayanan"
          rows={4}
          value={data.areaLayanan}
          onChange={(e) =>
            onChange('areaLayanan', e.target.value)
          }
          placeholder="Masukkan informasi area layanan..."
          className="w-full resize-y rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />

        <p className="text-xs text-[#777777]">
          Informasi ini akan digunakan sebagai penjelasan area layanan kepada pelanggan.
        </p>
      </div>

      {/* TOMBOL SIMPAN */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="gwo-button inline-flex items-center justify-center gap-2 rounded-xl bg-[#F01E2C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <FiRefreshCw
                size={16}
                className="animate-spin"
              />
              Menyimpan...
            </>
          ) : (
            <>
              <FiSave size={16} />
              Simpan Perubahan
            </>
          )}
        </button>
      </div>
    </form>
  )
}

export default FormAreaLayanan
