
import { useEffect, useMemo, useState } from 'react'

import api from '../../services/api'

import NavigasiBar from '../../components/NavigasiBar'
import Footer from '../../components/Footer'

import HeaderGaleri from '../../components/GaleriPelanggan/HeaderGaleri'
import FilterGaleri from '../../components/GaleriPelanggan/FilterGaleri'
import GridDokumentasi from '../../components/GaleriPelanggan/GridDokumentasi'

function GaleriPelanggan() {
  const [dokumentasi, setDokumentasi] = useState([])
  const [filterAktif, setFilterAktif] = useState('semua')
  const [tanggalDipilih, setTanggalDipilih] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // AMBIL DATA GALERI DARI BACKEND
  useEffect(() => {
    const ambilDokumentasi = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get('/galeri')

        const data = response.data.data || []

        const hasil = data.map((item) => ({
          id: item.id_galeri,
          judul: item.judul || '',
          deskripsi: item.deskripsi || '',
          foto: item.url || '',
          tanggalUpload: item.tanggal_upload
            ? item.tanggal_upload.slice(0, 10)
            : '',
        }))

        setDokumentasi(hasil)
      } catch (err) {
        console.error('Gagal mengambil galeri:', err)
        setError(
          err.response?.data?.message ||
          'Gagal memuat dokumentasi galeri.'
        )
      } finally {
        setLoading(false)
      }
    }

    ambilDokumentasi()
  }, [])

  // PROSES FILTER DOKUMENTASI
  const hasilFilter = useMemo(() => {
    let hasil = [...dokumentasi]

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
  }, [dokumentasi, filterAktif, tanggalDipilih])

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

        <section className="px-6 pb-16 md:pb-20">
          <div className="mx-auto max-w-7xl">

            <FilterGaleri
              filterAktif={filterAktif}
              tanggalDipilih={tanggalDipilih}
              onUbahFilter={ubahFilter}
              onUbahTanggal={setTanggalDipilih}
            />

            {loading ? (
              <div className="py-16 text-center text-sm text-[#B8B8B8]">
                Memuat dokumentasi galeri...
              </div>
            ) : error ? (
              <div className="py-16 text-center">
                <p className="text-sm text-red-400">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 rounded-lg bg-[#F01E2C] px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                  Coba Lagi
                </button>
              </div>
            ) : (
              <GridDokumentasi
                dokumentasi={hasilFilter}
                filterAktif={filterAktif}
              />
            )}

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default GaleriPelanggan
