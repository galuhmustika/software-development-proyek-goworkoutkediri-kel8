import { FiCheckCircle } from 'react-icons/fi'

function KetentuanLayanan() {
  const ketentuan = [
    'Pelanggan wajib mengisi data booking dengan benar dan lengkap.',
    'Pastikan tanggal, jam, program, dan pelatih sudah sesuai sebelum konfirmasi.',
    'Jadwal latihan perlu dikonfirmasi terlebih dahulu oleh admin.',
    'Untuk pembayaran QRIS dan transfer BRI, pelanggan perlu mengirimkan bukti pembayaran kepada admin melalui WhatsApp.',
    'Biaya transportasi dihitung berdasarkan jarak perjalanan pelatih menuju lokasi pelanggan.',
    'Perubahan atau pembatalan jadwal perlu dikomunikasikan kepada admin.',
  ]

  return (
    <section className="px-6 py-8 md:py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-7">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
            TERMS & CONDITIONS
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            Ketentuan Layanan
          </h2>
        </div>

        <div className="gwo-card rounded-2xl border border-[#292929] bg-[#1F1F1F] p-6 md:p-8">
          <div className="space-y-5">
            {ketentuan.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
              >
                <FiCheckCircle
                  className="mt-0.5 shrink-0 text-fit-red"
                  size={19}
                />

                <p className="text-sm leading-relaxed text-[#D0D0D0]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default KetentuanLayanan
