import './App.css'
import BackupBanner from './components/BackupBanner'
import CoinSlider from './components/CoinSlider'
import Hero from './components/Hero'
import LedgerWalletFeatures from './components/LedgerWalletFeatures'
import Navbar from './components/Navbar'
import SignersSection from './components/SignersSection'
import VerifyBanner from './components/VerifyBanner'
import WalletSection from './components/WalletSection'
import IntegrationsSection from './components/IntegrationsSection'
import Testimonials from './components/Testimonials'
import FAQSection from './components/FAQSection'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <VerifyBanner />
      <SignersSection/>
      <WalletSection/>
      <CoinSlider/>
      <LedgerWalletFeatures/>
      <BackupBanner/>
      <IntegrationsSection/>
      <Testimonials/>
      <FAQSection/>
      <Footer/>
    </>
  )
}

export default App
