
import BerandaPelanggan from './Halaman/User/BerandaPelanggan'
import ProgramPelanggan from './Halaman/User/ProgramPelanggan'
import BookingPelanggan from './Halaman/User/BookingPelanggan'
import GaleriPelanggan from './Halaman/User/GaleriPelanggan'
import InformasiLayanan from './Halaman/User/InformasiLayanan'

import LoginAdmin from './Halaman/Admin/LoginAdmin'
import DashboardAdmin from './Halaman/Admin/DashboardAdmin'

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

    case '/admin/login':
      return <LoginAdmin />

    case '/admin/dashboard':
      return <DashboardAdmin />

    case '/':
    default:
      return <BerandaPelanggan />
  }
}

export default App
