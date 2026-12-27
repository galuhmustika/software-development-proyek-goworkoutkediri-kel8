
import { FiDollarSign, FiInfo } from 'react-icons/fi'

function formatRupiah(nilai) {
  const angka = Number(nilai || 0)

  return angka.toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
}

function FormBiayaLayanan({ data, onChange }) {
  const daftarBiaya = [
    {
      id: 'hargaPersonal',
      label: 'Harga Personal Home',
      deskripsi: 'Biaya latihan untuk satu peserta.',
      value: data.hargaPersonal,
      satuan: '/ peserta',
    },
    {
      id: 'hargaGroup',
      label: 'Harga Group Home',
      deskripsi: 'Biaya latihan per peserta dalam program grup.',
      value: data.hargaGroup,
      satuan: '/ peserta',
    },
    {
      id: 'biayaTransportasi',
      label: 'Biaya Transportasi',
      deskripsi: 'Biaya transportasi per kilometer.',
      value: data.biayaTransportasi,
      satuan: '/ km',
    },
  ]

  const handleNominalChange = (field, value) => {
    const angka = value.replace(/\D/g, '')
    onChange(field, angka)
  }

  return (
    <div className="gwo-card space-y-5 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F01E2C]/10 text-[#F01E2C]">
          <FiDollarSign size={21} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Biaya Layanan
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] sm:text-sm">
            Atur harga program latihan dan biaya transportasi pelanggan.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {daftarBiaya.map((biaya) => (
          <div key={biaya.id} className="space-y-2">
            <label
              htmlFor={biaya.id}
              className="text-sm font-medium text-[#F5F5F5]"
            >
              {biaya.label}
            </label>

            <div className="flex overflow-hidden rounded-xl border border-[#303030] bg-[#101010] transition-colors duration-300 focus-within:border-[#F01E2C]">
              <span className="flex items-center border-r border-[#303030] px-3 text-sm text-[#888888]">
                Rp
              </span>

              <input
                id={biaya.id}
                type="text"
                inputMode="numeric"
                value={biaya.value || ''}
                onChange={(e) =>
                  handleNominalChange(biaya.id, e.target.value)
                }
                placeholder="25000"
                className="min-w-0 w-full bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-[#666666]"
              />
            </div>

            <p className="text-xs text-[#777777]">
              {biaya.deskripsi}
            </p>

            <p className="text-xs font-medium text-[#F01E2C]">
              {formatRupiah(biaya.value)} {biaya.satuan}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#303030] bg-[#101010] p-4">
        <p className="mb-3 text-sm font-semibold text-white">
          Ringkasan Biaya
        </p>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#888888]">Personal Home</span>
            <span className="font-medium text-white">
              {formatRupiah(data.hargaPersonal)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[#888888]">Group Home</span>
            <span className="font-medium text-white">
              {formatRupiah(data.hargaGroup)} / peserta
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[#888888]">Transportasi</span>
            <span className="font-medium text-white">
              {formatRupiah(data.biayaTransportasi)} / km
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-300">
        <FiInfo size={16} className="mt-0.5 shrink-0" />
        <span>
          Perubahan biaya belum bisa disimpan ke database karena API
          informasi layanan belum menyediakan field harga dan transportasi.
        </span>
      </div>
    </div>
  )
}

export default FormBiayaLayanan
