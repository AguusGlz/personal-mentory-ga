import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Pricing from './components/Pricing'
import Booking from './components/Booking'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Pricing />
      <Booking />
      <Footer />
    </div>
  )
}

export default App