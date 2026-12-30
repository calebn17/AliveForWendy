import { useLayoutEffect } from 'react'
import Alive from './components/Alive'
import Footer from './components/Footer'
import Give from './components/Give'
import Header from './components/Header'
import Hero from './components/Hero'
import Impact from './components/Impact'
import Mission from './components/Mission'
import Story from './components/Story'

function getHashId(hash: string) {
  const rawId = hash.slice(1)
  if (!rawId) return null

  try {
    return decodeURIComponent(rawId)
  } catch {
    return rawId
  }
}

function scrollToCurrentHash() {
  const hash = window.location.hash
  if (!hash || hash === '#') return

  const id = getHashId(hash)
  if (!id) return

  document.getElementById(id)?.scrollIntoView()
}

function App() {
  useLayoutEffect(() => {
    const scroll = () => {
      scrollToCurrentHash()
    }

    scroll()
    window.addEventListener('hashchange', scroll)
    window.addEventListener('load', scroll)
    void document.fonts?.ready.then(scroll)

    return () => {
      window.removeEventListener('hashchange', scroll)
      window.removeEventListener('load', scroll)
    }
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <Mission />
        <Impact />
        <Alive />
        <Give />
      </main>
      <Footer />
    </>
  )
}

export default App
