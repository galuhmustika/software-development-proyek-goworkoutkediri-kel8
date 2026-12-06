import { useMemo, useState } from 'react'
import NavigasiBar from '../components/NavigasiBar'
import Footer from '../components/Footer'

function GaleriPelanggan() {
  const [filterAktif, setFilterAktif] = useState('semua')
  const [tanggalDipilih, setTanggalDipilih] = useState('')

  // Data dokumentasi sementara.
  // Nantinya dapat dihubungkan dengan data dari backend.
  const dokumentasi = []

  const daftarFilter = [
    { id: 'semua', label: 'Semua' },
    { id: 'terbaru', label: 'Terbaru' },
    { id: 'terlama', label: 'Terlama' },
    { id: 'tanggal', label: 'Pilih Tanggal' },
  ]

  const hasilFilter = useMemo(() => {
    let hasil = [...dokumentasi]

    if (filterAktif === 'terbaru') {
      hasil.sort(
        (a, b) =>
          new Date(b.tanggalUpload) - new Date(a.tanggalUpload),
      )
    }

    if (filterAktif === 'terlama') {
      hasil.sort(
        (a, b) =>
          new Date(a.tanggalUpload) - new Date(b.tanggalUpload),
      )
    }

    if (filterAktif === 'tanggal' && tanggalDipilih) {
      hasil = hasil.filter(
        (item) => item.tanggalUpload === tanggalDipilih,
      )
    }

    return hasil
  }, [filterAktif, tanggalDipilih])

  const ubahFilter = (filter) => {
    setFilterAktif(filter)

    if (filter !== 'tanggal') {
      setTanggalDipilih('')
    }
  }

  return (
    <>
      <NavigasiBar />

      <main className="min-h-screen bg-[#0D0D0D] text-white">
        {/* HEADER GALERI */}
        <section className="px-6 pb-8 pt-28 md:pb-10 md:pt-32">
          <div className="mx-auto max-w-7xl">
            <p className="mb-2 text-xs font-semibold tracking-[0.3em] text-fit-red">
              OUR GALLERY
            </p>

            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              Momen Perjalanan Latihan
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B8B8B8] md:text-base">
              Dokumentasi kegiatan dan perjalanan latihan
              bersama Go Work Out Kediri.
            </p>
          </div>
        </section>

        {/* DAFTAR DOKUMENTASI */}
        <section className="px-6 pb-16 md:pb-20">
          <div className="mx-auto max-w-7xl">
            {/* JUDUL DAN JUMLAH FOTO */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold md:text-xl">
                Dokumentasi
              </h2>

              <span className="text-sm text-[#B8B8B8]">
                {hasilFilter.length} foto
              </span>
            </div>

            {/* FILTER HORIZONTAL */}
            <div className="mb-7 flex flex-wrap items-center gap-2 md:gap-3">
              {daftarFilter.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => ubahFilter(filter.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all duration-300 md:text-sm ${
                    filterAktif === filter.id
                      ? 'bg-fit-red text-white'
                      : 'bg-[#1F1F1F] text-[#B8B8B8] hover:bg-[#333333] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* INPUT TANGGAL */}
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
                  onChange={(e) => setTanggalDipilih(e.target.value)}
                  className="w-full rounded-xl border border-[#333333] bg-[#1F1F1F] px-4 py-3 text-sm text-white outline-none transition focus:border-fit-red"
                />
              </div>
            )}

            {/* GRID CARD DOKUMENTASI */}
            {hasilFilter.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
                {hasilFilter.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#292929] bg-[#1F1F1F] transition duration-300 hover:-translate-y-1 hover:border-fit-red/50"
                  >
                    <div className="aspect-[1.2/1] overflow-hidden bg-[#292929]">
                      <img
                        src={item.foto}
                        alt={item.judul}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-3 md:p-4">
                      <h3 className="truncate text-sm font-semibold md:text-base">
                        {item.judul}
                      </h3>

                      <p className="mt-2 text-xs text-[#B8B8B8]">
                        {new Date(
                          `${item.tanggalUpload}T00:00:00`,
                        ).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* KONDISI KOSONG */
              <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#333333] bg-[#151515] px-5 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#242424]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#777777]"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                  </svg>
                </div>

                <h3 className="text-base font-semibold">
                  Belum Ada Dokumentasi
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#888888] md:text-sm">
                  {filterAktif === 'tanggal'
                    ? 'Belum ada dokumentasi yang diunggah pada tanggal tersebut.'
                    : 'Dokumentasi kegiatan latihan akan ditampilkan di sini.'}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default GaleriPelanggan
