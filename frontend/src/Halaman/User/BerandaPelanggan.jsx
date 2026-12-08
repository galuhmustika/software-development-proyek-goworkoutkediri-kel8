import NavigasiBar from '../../components/NavigasiBar'
import Footer from '../../components/Footer'
import HeroSection from '../../components/Beranda/HeroSection'
import KeunggulanLayanan from '../../components/Beranda/KeunggulanLayanan'
import ProgramWorkout from '../../components/Beranda/Programworkout'
import CaraBooking from '../../components/Beranda/Carabooking'
import CTASection from '../../components/CTA'

function BerandaPelanggan() {
  return (
    <>
      <NavigasiBar />

      <div className="bg-gradient-to-b from-fit-red via-black-88 to-black">
        <main>
          <HeroSection />
          <KeunggulanLayanan />
          <ProgramWorkout />
          <CaraBooking />
          <CTASection />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default BerandaPelanggan
