import { SkipLink } from './components/layout/SkipLink'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/home/Hero'
import { AboutTeam } from './components/home/AboutTeam'
import { OurWork } from './components/home/OurWork'
import { ClosingInvitation } from './components/home/ClosingInvitation'
import { useReveal } from './components/common/useReveal'

/** Homepage composition — section order from the Rev 2 brief §02 (11 Dec 2026). */
export default function App() {
  useReveal()
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <AboutTeam />
        <OurWork />
        <ClosingInvitation />
      </main>
      <Footer />
    </>
  )
}
