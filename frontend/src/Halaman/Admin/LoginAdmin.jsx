
import { useState } from 'react'
import DashboardAdmin from './DashboardAdmin'

import api from '../../services/api'
import FormLogin from '../../components/LoginAdmin/FormLogin'
import WelcomePanel from '../../components/LoginAdmin/WelcomePanel'
import TransitionLogin from '../../components/LoginAdmin/TransitionLogin'

function LoginAdmin() {
  const [transisiAktif, setTransisiAktif] = useState(false)
  const [dashboardAktif, setDashboardAktif] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async ({ username, password }) => {
    if (loading || transisiAktif) return

    setLoading(true)
    setError('')

    try {
      const response = await api.post('/login', {
        username,
        password,
      })

      const result = response.data

      if (!result.success || !result.data?.token) {
        throw new Error(
          result.message || 'Login gagal. Silakan coba kembali.'
        )
      }

      // Simpan token dan identitas admin
      localStorage.setItem('admin_token', result.data.token)
      localStorage.setItem('admin_user', JSON.stringify({
        id_admin: result.data.id_admin,
        username: result.data.username,
      }))

      // Jalankan animasi hanya jika login berhasil
      setTransisiAktif(true)

      setTimeout(() => {
        window.history.pushState({}, '', '/admin/dashboard')
        setDashboardAktif(true)
      }, 1500)

    } catch (err) {
      if (err.response?.status === 401) {
        setError('Username atau password salah.')
      } else if (err.response?.data?.message) {
        setError(err.response.data.message)
      } else {
        setError(
          'Tidak dapat terhubung ke server. Pastikan backend Laravel sedang berjalan.'
        )
      }
    } finally {
      setLoading(false)
    }
  }

  if (dashboardAktif) {
    return <DashboardAdmin />
  }

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#0D0D0D] px-4 py-8 font-[Poppins] sm:px-6">

      {/* BACKGROUND */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-fit-red/10 blur-[100px]" />

        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-fit-red/10 blur-[120px]" />
      </div>

      {/* LOGIN CARD */}
      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-2xl md:min-h-[570px] md:grid-cols-2">

        <FormLogin
          onLogin={handleLogin}
          disabled={loading || transisiAktif}
          error={error}
        />

        <WelcomePanel />

      </div>

      {/* ANIMASI TRANSISI */}
      <TransitionLogin aktif={transisiAktif} />

    </main>
  )
}

export default LoginAdmin
