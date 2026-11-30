import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import hero1 from '../../assets/images/hero-1.jpg'
import hero2 from '../../assets/images/hero-2.jpg'
import hero3 from '../../assets/images/hero-3.jpg'
import hero4 from '../../assets/images/hero-4.jpg'

const slides = [
  { src: hero1, width: 1400, height: 1050 },
  { src: hero2, width: 1400, height: 1050 },
  { src: hero3, width: 1400, height: 1050 },
  { src: hero4, width: 1280, height: 720 },
]

// Rotates decorative parish photographs behind the Home hero copy.
function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const visibleIndex = reduceMotion ? 0 : activeIndex

  // These photos are static assets for now.
  useEffect(() => {
    if (reduceMotion) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 5000)
    return () => window.clearInterval(intervalId)
  }, [reduceMotion])

  return (
    <div className="hero__slideshow">
      {slides.map((slide, index) => (
        <img
          className={`hero__slide${index === visibleIndex ? ' hero__slide--active' : ''}`}
          src={slide.src}
          width={slide.width}
          height={slide.height}
          alt=""
          aria-hidden="true"
          key={slide.src}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
        />
      ))}
    </div>
  )
}

export default HeroSlideshow
