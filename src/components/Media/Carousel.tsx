import Image from 'next/image'
import React, { useState, useEffect, useRef, useCallback } from 'react'
import WatermarkedImage from '@/components/WatermarkedImage'

export interface CarouselSlide {
  image: string
  title: string
  description: string
}
interface CarouselProps {
  slides: CarouselSlide[]
  autoPlay?: boolean
  showThumbnails?: boolean
}

const Carousel: React.FC<CarouselProps> = ({ slides, autoPlay = true, showThumbnails = false }) => {
  // Add cloned slides for infinite loop effect
  const extendedSlides = React.useMemo(() => {
    if (slides.length < 2) return slides
    return [slides[slides.length - 1], ...slides, slides[0]]
  }, [slides])

  const [current, setCurrent] = useState(slides.length < 2 ? 0 : 1)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const thumbnailsRef = useRef<HTMLDivElement>(null)

  // The "real" index of the slide (0 to slides.length - 1)
  const realIndex = React.useMemo(() => {
    if (slides.length < 2) return current
    if (current === 0) return slides.length - 1
    if (current === extendedSlides.length - 1) return 0
    return current - 1
  }, [current, slides.length, extendedSlides.length])

  const next = React.useCallback(() => {
    if (slides.length < 2) return
    if (!isTransitioning) {
      setIsTransitioning(true)
      setCurrent((prev) => prev + 1)
    }
  }, [isTransitioning, slides.length])

  const prev = React.useCallback(() => {
    if (slides.length < 2) return
    if (!isTransitioning) {
      setIsTransitioning(true)
      setCurrent((prev) => prev - 1)
    }
  }, [isTransitioning, slides.length])

  const handleTransitionEnd = () => {
    setIsTransitioning(false)
    if (current === 0) {
      setCurrent(slides.length)
    } else if (current === extendedSlides.length - 1) {
      setCurrent(1)
    }
  }

  // Handle jump to specific slide
  const goToSlide = (index: number) => {
    if (slides.length < 2) return
    setIsTransitioning(true)
    setCurrent(index + 1)
  }

  // Scroll active thumbnail into view
  const scrollThumbnailIntoView = useCallback(() => {
    if (!thumbnailsRef.current) return

    const container = thumbnailsRef.current
    const activeThumbnail = container.children[realIndex] as HTMLElement

    if (!activeThumbnail) return

    const containerRect = container.getBoundingClientRect()
    const thumbnailRect = activeThumbnail.getBoundingClientRect()

    // Calculate scroll position to center the active thumbnail
    const scrollLeft =
      thumbnailRect.left - containerRect.left - containerRect.width / 2 + thumbnailRect.width / 2

    container.scrollTo({
      left: container.scrollLeft + scrollLeft,
      behavior: 'smooth',
    })
  }, [realIndex])

  useEffect(() => {
    if (!autoPlay || slides.length < 2) return
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [autoPlay, next, slides.length])

  useEffect(() => {
    if (showThumbnails) {
      scrollThumbnailIntoView()
    }
  }, [realIndex, showThumbnails, scrollThumbnailIntoView])

  return (
    <div className={`flex flex-col gap-4 w-full`}>
      {/* Main Slider Area */}
      <div
        className="relative overflow-hidden group w-full"
        style={{ borderRadius: '12px', direction: 'ltr' }}
      >
        <div
          className="flex"
          style={{
            transform: `translateX(-${current * 100}%)`,
            transition: isTransitioning ? 'transform 700ms ease-in-out' : 'none',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedSlides.map((slide, idx) => (
            <div
              key={idx}
              className="w-full flex-shrink-0 relative aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/11]"
            >
              <WatermarkedImage
                src={slide.image}
                alt={slide.title || ''}
                className="w-full h-full object-cover"
                watermarkSrc="/images/logo.jpg"
                position="bottom-right"
                opacity={0.6}
                scale={0.4}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent flex items-center justify-center text-white p-6 md:p-12">
                {' '}
                <div className="text-center max-w-2xl w-full px-4">
                  <h2 className="text-xl sm:text-3xl md:text-5xl font-bold mb-3 md:mb-6 leading-tight drop-shadow-lg">
                    {slide.title}
                  </h2>
                  <p className="text-xs sm:text-base md:text-lg opacity-90 line-clamp-3 md:line-clamp-none max-w-lg mx-auto drop-shadow-md">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/10 hover:bg-white/30 backdrop-blur-md text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
          aria-label="Previous slide"
        >
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/10 hover:bg-white/30 backdrop-blur-md text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
          aria-label="Next slide"
        >
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Indicators (Optional dot overlay) */}
        {!showThumbnails && (
          <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-16 h-12 sm:w-20 sm:h-16 md:w-24 md:h-20 rounded-md cursor-pointer transition-all duration-300 flex-shrink-0 snap-center ${
                  realIndex === idx ? 'ring-2 ring-primary' : 'opacity-60 hover:opacity-100'
                }`}
                style={{ backgroundColor: idx === realIndex ? '#007bff' : undefined }}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails Area */}
      {showThumbnails && (
        <div
          ref={thumbnailsRef}
          className="flex gap-2 overflow-x-auto py-2 px-4 hide-scrollbar snap-x snap-mandatory"
          style={{ scrollBehavior: 'smooth', direction: 'ltr' }}
        >
          {slides.map((slide, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`flex-shrink-0 relative w-20 sm:w-32 aspect-video overflow-hidden transition-all duration-300 border-2 ${
                idx === realIndex
                  ? 'scale-105 shadow-lg opacity-100'
                  : 'border-transparent opacity-50 hover:opacity-80'
              }`}
              style={{
                borderRadius: '6px',
                borderColor: idx === realIndex ? '#007bff' : 'transparent',
              }}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                fill
              />
              {idx === realIndex && <div className="absolute inset-0 bg-black/10" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Carousel
