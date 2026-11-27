import React from 'react'
import Hero from '../components/sections/heroSection'
import Plans from '../components/sections/programSection'
import Marquee from '../components/sections/Marquee'

function Landing() {
  return (
    <div>
      <Hero/>
      <Marquee/>
      <Plans/>
    </div>
  )
}

export default Landing
