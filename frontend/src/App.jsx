import BerandaPelanggan from './Halaman/BerandaPelanggan'
import ProgramPelanggan from './Halaman/ProgramPelanggan'
import BookingPelanggan from './Halaman/BookingPelanggan'
import GaleriPelanggan from './Halaman/GaleriPelanggan'
import InformasiLayanan from './Halaman/InformasiLayanan'

function App() {
  const halaman = window.location.pathname

  switch (halaman) {
    case '/booking':
      return <BookingPelanggan />

    case '/program':
      return <ProgramPelanggan />

    case '/galeri':
      return <GaleriPelanggan />

    case '/informasi-layanan':
      return <InformasiLayanan />

    case '/':
    default:
      return <BerandaPelanggan />
  }
}

export default App
