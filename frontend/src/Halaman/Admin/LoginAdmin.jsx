import { useState } from 'react'
import DashboardAdmin from './DashboardAdmin'

import FormLogin from '../../components/LoginAdmin/FormLogin'
import WelcomePanel from '../../components/LoginAdmin/WelcomePanel'
import TransitionLogin from '../../components/LoginAdmin/TransitionLogin'

function LoginAdmin() {
  const [transisiAktif, setTransisiAktif] = useState(false)
  const [dashboardAktif, setDashboardAktif] = useState(false)

  const handleLogin = () => {
    if (transisiAktif) return

    setTransisiAktif(true)

    setTimeout(() => {
      window.history.pushState({}, '', '/admin/dashboard')
      setDashboardAktif(true)
    }, 1500)
  }

  // LANGSUNG TAMPILKAN DASHBOARD SETELAH TRANSISI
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
          disabled={transisiAktif}
        />

        <WelcomePanel />

      </div>

      {/* ANIMASI TRANSISI */}
      <TransitionLogin aktif={transisiAktif} />

    </main>
  )
}

export default LoginAdmin
