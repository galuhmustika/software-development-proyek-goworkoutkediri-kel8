import { FiCreditCard, FiInfo } from 'react-icons/fi'

function MetodePembayaran() {
  const metodePembayaran = [
    {
      nama: 'Cash',
      deskripsi:
        'Pembayaran secara tunai sesuai kesepakatan dengan admin atau pelatih.',
    },
    {
      nama: 'QRIS',
      deskripsi:
        'Pembayaran melalui pemindaian kode QRIS yang disediakan.',
    },
    {
      nama: 'Transfer BRI',
      deskripsi:
        'Pembayaran melalui transfer ke rekening BRI yang diinformasikan admin.',
    },
  ]

  return (
    <section className="bg-[#0D0D0D] px-6 py-8 md:py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-7">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
            PAYMENT METHOD
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            Metode Pembayaran
          </h2>

          <p className="mt-3 text-sm text-[#B8B8B8]">
            Tersedia beberapa metode pembayaran untuk memudahkan
            pelanggan.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {metodePembayaran.map((metode) => (
            <div
              key={metode.nama}
              className="gwo-card rounded-xl border border-[#333333] bg-[#1F1F1F] p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                <FiCreditCard size={22} />
              </div>

              <h3 className="font-bold">
                {metode.nama}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
                {metode.deskripsi}
              </p>
            </div>
          ))}
        </div>

        <div className="gwo-card mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#1F1F1F] p-5">
          <FiInfo
            className="mt-0.5 shrink-0 text-fit-red"
            size={20}
          />

          <p className="text-xs leading-relaxed text-[#B8B8B8] md:text-sm">
            Untuk pembayaran QRIS dan transfer BRI, bukti pembayaran
            dikirimkan secara manual melalui WhatsApp admin setelah
            mendapatkan informasi pembayaran.
          </p>
        </div>

      </div>
    </section>
  )
}

export default MetodePembayaran
