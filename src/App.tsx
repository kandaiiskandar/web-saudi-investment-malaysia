import { SkipLink } from './components/layout/SkipLink'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/home/Hero'
import { Introduction } from './components/home/Introduction'
import { FeatureCards } from './components/home/FeatureCards'
import { MediaBand } from './components/home/MediaBand'
import { AboutUs } from './components/home/AboutUs'
import { InvestmentStrategy } from './components/home/InvestmentStrategy'
import { InvestmentSectors } from './components/home/InvestmentSectors'

/** Homepage composition. Section order is fixed by the approved design (brief §9). */
export default function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Introduction />
        <FeatureCards />
        <MediaBand id="collaboration" />
        <AboutUs />
        <MediaBand id="growth" />
        <InvestmentStrategy />
        <MediaBand id="sustainability" />
        <InvestmentSectors />
      </main>
      <Footer />
    </>
  )
}
