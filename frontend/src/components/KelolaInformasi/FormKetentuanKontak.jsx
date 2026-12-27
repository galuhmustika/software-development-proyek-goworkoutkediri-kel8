
import {
  FiFileText,
  FiMessageCircle,
  FiSave,
  FiRefreshCw,
  FiInfo,
} from 'react-icons/fi'

function FormKetentuanKontak({ data, onChange, onSave, menyimpan }) {
  return (
    <div className="gwo-card space-y-5 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F01E2C]/10 text-[#F01E2C]">
          <FiFileText size={21} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Ketentuan dan Kontak
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] sm:text-sm">
            Atur informasi ketentuan layanan, langkah booking, dan kontak admin.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="whatsappAdmin"
          className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]"
        >
          <FiMessageCircle className="text-[#F01E2C]" />
          Nomor WhatsApp Admin
        </label>

        <input
          id="whatsappAdmin"
          type="tel"
          inputMode="numeric"
          value={data.whatsappAdmin || ''}
          onChange={(e) =>
            onChange(
              'whatsappAdmin',
              e.target.value.replace(/\D/g, '')
            )
          }
          placeholder="Contoh: 6281234567890"
          className="w-full rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />

        <p className="text-xs text-[#777777]">
          Gunakan format nomor internasional tanpa tanda + atau spasi.
        </p>

        <button
          type="button"
          onClick={onSave}
          disabled={menyimpan}
          className="gwo-button inline-flex items-center justify-center gap-2 rounded-xl bg-[#F01E2C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {menyimpan ? (
            <>
              <FiRefreshCw className="animate-spin" size={16} />
              Menyimpan...
            </>
          ) : (
            <>
              <FiSave size={16} />
              Simpan Kontak
            </>
          )}
        </button>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="langkahBooking"
          className="text-sm font-medium text-[#F5F5F5]"
        >
          Langkah-Langkah Booking
        </label>

        <textarea
          id="langkahBooking"
          rows={6}
          value={data.langkahBooking || ''}
          onChange={(e) =>
            onChange('langkahBooking', e.target.value)
          }
          placeholder="Masukkan langkah-langkah booking..."
          className="w-full resize-y rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="ketentuan"
          className="text-sm font-medium text-[#F5F5F5]"
        >
          Ketentuan Layanan
        </label>

        <textarea
          id="ketentuan"
          rows={6}
          value={data.ketentuan || ''}
          onChange={(e) => onChange('ketentuan', e.target.value)}
          placeholder="Masukkan ketentuan layanan..."
          className="w-full resize-y rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-300">
        <FiInfo size={16} className="mt-0.5 shrink-0" />
        <span>
          Nomor WhatsApp dapat disimpan ke backend. Langkah booking dan
          ketentuan belum memiliki field penyimpanan pada API.
        </span>
      </div>
    </div>
  )
}

export default FormKetentuanKontak
