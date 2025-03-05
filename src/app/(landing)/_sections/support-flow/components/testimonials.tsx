'use client'

import React, { useState, useEffect } from 'react'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const TESTIMONIALS = [
  {
    author: 'Alex Zamfir',
    content: `Performanța, în orice domeniu, se face cu investiții majore. Când vine vorba de copii și juniori sportivi, în afara părinților nu prea mai vrea nimeni să se implice financiar, iar părinții au și ei limitele lor. Cred și sper ca această platformă să faciliteze accesul sportivilor către susținerea de care au nevoie și mai sper ca în câțiva ani această susținere, pornită aici, să dea roade.`,
    title: 'General Manager at THE FUNNY BRAND'
  },
  {
    author: 'Carla-Beatriz Bunta',
    content:
      'Am făcut la rândul meu mulți ani de sport și știu cât de greu poate fi pentru un sportiv de performanță să-și atingă adevăratul potențial atunci când resursele financiare devin un obstacol. Această aplicație este mai mult decât o platformă, este o șansă reală pentru sportivii talentați să continue să lupte pentru visul lor. Cred cu tărie că susținerea comunității poate face diferența, iar această inițiativă oferă exact acel sprijin de care mulți au nevoie!',
    title: 'Fostă sportivă, actual programator'
  },
  {
    author: 'Raul Reci',
    content: `M-am alăturat acestei mișcări pentru că, fiind și eu sportiv, știu cât de greu poate fi când nu ai suficient
            sprijin sau resurse. Proiectul tău mi se pare super util, iar faptul că vrei să creezi ceva care să ajute
            alți sportivi mă face să vreau să contribui și eu la construirea acestui mediu de susținere. E un proiect
            care îmi vorbește din inimă și cred că poate face o diferență reală pentru mulți tineri talentați.`,
    title: 'Sportiv'
  }
]

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Function to go to next slide
  const nextSlide = () => {
    if (isTransitioning) return

    setIsTransitioning(true)
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))

    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false)
    }, 500)
  }

  // Function to go to previous slide
  const prevSlide = () => {
    if (isTransitioning) return

    setIsTransitioning(true)
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))

    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false)
    }, 500)
  }

  // Auto advance slides every 8 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     nextSlide()
  //   }, 8000)

  //   return () => clearInterval(interval)
  // }, [activeIndex, isTransitioning])

  // Calculate which slides to show based on activeIndex
  const getVisibleSlides = () => {
    return [activeIndex, (activeIndex + 1) % TESTIMONIALS.length, (activeIndex + 2) % TESTIMONIALS.length]
  }

  const visibleSlides = getVisibleSlides()

  return (
    <div className="py-8 px-4">
      <h3 className="text-2xl font-bold">Ce spune lumea</h3>

      {/* Slider container */}
      <div className="relative m:w-full mx-auto">
        {/* Testimonials container */}
        <div className="flex overflow-hidden gap-4 p-5 m:p-10">
          {visibleSlides.map((slideIndex, i) => (
            <div
              key={slideIndex}
              className={`w-full md:w-1/3 flex-shrink-0 transition-all duration-500 ease-in-out transform
                ${isTransitioning ? 'opacity-70' : 'opacity-100'}
                ${i === 0 ? '' : 'hidden md:block'}`}
            >
              <div className="bg-gradient-to-br from-white to-orange-50 p-6 rounded-xl relative border-2 border-orange-500 shadow-lg h-full">
                <div className="absolute -top-4 -left-4 bg-orange-700 rounded-full p-2 shadow-md">
                  <Quote size={24} className="text-white" />
                </div>
                <blockquote className="text-gray-800 m:pt-4 m:pl-4 italic">
                  <p className="mb-4 leading-relaxed">{TESTIMONIALS[slideIndex].content}</p>
                  <footer className="text-right mt-2 border-t border-orange-100 pt-2">
                    <span className="text-lg font-bold text-orange-700 inline-block">
                      {TESTIMONIALS[slideIndex].author}
                    </span>
                    {TESTIMONIALS[slideIndex].title && (
                      <p className="text-sm text-gray-600">{TESTIMONIALS[slideIndex].title}</p>
                    )}
                  </footer>
                </blockquote>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -left-4 -translate-y-1/2 bg-orange-700 text-white p-2 rounded-full hover:bg-orange-600 transition-colors z-10 shadow-md hidden md:block"
          disabled={isTransitioning}
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 -right-4 -translate-y-1/2 bg-orange-700 text-white p-2 rounded-full hover:bg-orange-600 transition-colors z-10 shadow-md hidden md:block"
          disabled={isTransitioning}
          aria-label="Next testimonial"
        >
          <ChevronRight size={24} />
        </button>

        {/* Mobile navigation - shown only on small screens */}
        <div className="flex justify-center gap-4 mt-6 m:hidden">
          <button
            onClick={prevSlide}
            className="bg-orange-700 text-white p-2 rounded-full hover:bg-orange-600 transition-colors"
            disabled={isTransitioning}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="bg-orange-700 text-white p-2 rounded-full hover:bg-orange-600 transition-colors"
            disabled={isTransitioning}
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Slide indicators */}
        <div className="hidden justify-center gap-2 mt-6 m:flex">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (!isTransitioning) {
                  setIsTransitioning(true)
                  setActiveIndex(index)
                  setTimeout(() => setIsTransitioning(false), 500)
                }
              }}
              className={`w-3 h-3 rounded-full transition-colors ${
                activeIndex === index ? 'bg-orange-700' : 'bg-orange-300'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
