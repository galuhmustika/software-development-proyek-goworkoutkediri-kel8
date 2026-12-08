import { useMemo, useState } from 'react'

import NavigasiBar from '../../components/NavigasiBar'
import Footer from '../../components/Footer'

import HeaderGaleri from '../../components/GaleriPelanggan/HeaderGaleri'
import FilterGaleri from '../../components/GaleriPelanggan/FilterGaleri'
import GridDokumentasi from '../../components/GaleriPelanggan/GridDokumentasi'

// Data dokumentasi sementara.
// Nantinya data ini akan diambil dari backend.
const DOKUMENTASI = []

function GaleriPelanggan() {
  const [filterAktif, setFilterAktif] = useState('semua')
  const [tanggalDipilih, setTanggalDipilih] = useState('')

  // PROSES FILTER DOKUMENTASI
  const hasilFilter = useMemo(() => {
    let hasil = [...DOKUMENTASI]

    if (filterAktif === 'terbaru') {
      hasil.sort(
        (a, b) =>
          new Date(b.tanggalUpload) -
          new Date(a.tanggalUpload)
      )
    }

    if (filterAktif === 'terlama') {
      hasil.sort(
        (a, b) =>
          new Date(a.tanggalUpload) -
          new Date(b.tanggalUpload)
      )
    }

    if (filterAktif === 'tanggal' && tanggalDipilih) {
      hasil = hasil.filter(
        (item) => item.tanggalUpload === tanggalDipilih
      )
    }

    return hasil
  }, [filterAktif, tanggalDipilih])

  // MENGUBAH FILTER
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

        <HeaderGaleri />

        {/* KONTEN GALERI */}
        <section className="px-6 pb-16 md:pb-20">
          <div className="mx-auto max-w-7xl">

            {/* FILTER */}
            <FilterGaleri
              filterAktif={filterAktif}
              tanggalDipilih={tanggalDipilih}
              onUbahFilter={ubahFilter}
              onUbahTanggal={setTanggalDipilih}
            />

            <GridDokumentasi
              dokumentasi={hasilFilter}
              filterAktif={filterAktif}
            />

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default GaleriPelanggan
