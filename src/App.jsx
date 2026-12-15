import { useCallback, useState } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import Header from "./Components/molecules/Header"
import KineticPreloader from "./Components/organisms/KineticPreloader"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Services from "./Pages/Services"
import Portfolio from "./Pages/Portfolio"
import Contact from "./Pages/Contact"
import Footer from "./Components/molecules/Footer"

function App() {
  const location = useLocation()
  const [completedPath, setCompletedPath] = useState(null)
  const isLoading = completedPath !== location.pathname
  const handlePreloaderComplete = useCallback(
    () => setCompletedPath(location.pathname),
    [location.pathname],
  )

  return (
    <div className="w-full min-h-screen bg-primary font-primary overflow-x-hidden">
      <Header />
      <main className="relative pt-[70px]">
        <div
          aria-hidden={isLoading}
          inert={isLoading}
          className={`transition-[opacity,transform] duration-[600ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100 ${
            isLoading
              ? "translate-y-3 scale-[0.985] opacity-0"
              : "translate-y-0 scale-100 opacity-100"
          }`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </main>
      <Footer />
      {isLoading && (
        <KineticPreloader
          key={location.pathname}
          onComplete={handlePreloaderComplete}
        />
      )}
    </div>
  )
}

export default App