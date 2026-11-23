
import BerandaPelanggan from './Halaman/BerandaPelanggan'
import ProgramPelanggan from './Halaman/ProgramPelanggan'
import BookingPelanggan from './Halaman/BookingPelanggan'


function App() {
  const halaman = window.location.pathname

  switch (halaman) {
    case '/booking':
      return <BookingPelanggan />

    case '/program':
      return <ProgramPelanggan />

    case '/':
    default:
      return <BerandaPelanggan />
  }
}

export default App
