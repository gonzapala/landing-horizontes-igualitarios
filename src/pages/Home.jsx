import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import Nosotros from '../components/sections/Nosotros'
import Valores from '../components/sections/Valores'
import Programas from '../components/sections/Programas'
import Impacto from '../components/sections/Impacto'
import Contacto from '../components/sections/Contacto'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Nosotros />
        <Valores />
        <Programas />
        <Impacto />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default Home
