'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const IMAGES = [
  { src: '/carrossel/1.webp', alt: 'Encontro presencial de alunos do Método Fimathe Experience' },
  { src: '/carrossel/3.webp', alt: 'Comunidade reunida em evento de trading com Marcelo Ferreira' },
  { src: '/carrossel/4.webp', alt: 'Sala de aula do curso Fimathe com alunos praticando análise gráfica' },
  { src: '/carrossel/5.webp', alt: 'Workshop ao vivo do Método Fimathe com explicação de operações' },
  { src: '/carrossel/6.webp', alt: 'Grupo de alunos certificados do Método Fimathe' },
  { src: '/carrossel/7.webp', alt: 'Painel de mercado Forex sendo analisado durante evento Fimathe' },
  { src: '/carrossel/8.webp', alt: 'Networking entre alunos da comunidade Velociclos PCM' },
  { src: '/carrossel/10.webp', alt: 'Mentoria em grupo com discussão de estratégias de scalper' },
  { src: '/carrossel/13.webp', alt: 'Encontro de encerramento do Fimathe Experience com a turma' },
  { src: '/carrossel/15.webp', alt: 'Alunos operando ao vivo com o Expert Advisor Velociclos PCM' },
  { src: '/carrossel/Imagem-Evento-2.webp', alt: 'Cobertura fotográfica do Evento Fimathe Experience' },
]

const AUTO_PLAY_DELAY = 6000

interface CarouselNavigationProps {
  currentIndex: number
  totalSlides: number
  isPlaying: boolean
  onGoToSlide: (index: number) => void
  onTogglePlay: () => void
}

function CarouselNavigation({
  currentIndex,
  totalSlides,
  isPlaying,
  onGoToSlide,
  onTogglePlay,
}: CarouselNavigationProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-4 p-4 pb-6">
      <div className="flex items-center gap-2" role="group" aria-label="Selecionar foto do carrossel">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            type="button"
            aria-current={index === currentIndex ? 'true' : undefined}
            aria-label={`Ir para foto ${index + 1}`}
            className={`h-2 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456] focus-visible:ring-offset-2 focus-visible:ring-offset-black/50 ${index === currentIndex ? 'w-10 bg-[#d8b456]' : 'w-2 bg-white/40 hover:bg-white/70'}`}
            onClick={() => onGoToSlide(index)}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label={isPlaying ? 'Pausar carrossel' : 'Retomar carrossel'}
        aria-pressed={isPlaying}
        className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-[#d8b456] hover:bg-black/70 hover:text-[#d8b456] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456]"
        onClick={onTogglePlay}
      >
        {isPlaying ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </div>
  )
}

interface CarouselThumbnailsProps {
  images: typeof IMAGES
  currentIndex: number
  onGoToSlide: (index: number) => void
}

function CarouselThumbnails({ images, currentIndex, onGoToSlide }: CarouselThumbnailsProps) {
  return (
    <div className="mt-5 overflow-hidden">
      <div className="flex gap-2 overflow-x-auto scroll-snap-x pb-2 -mx-4 px-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Ver miniatura ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : 'false'}
            className={`flex-shrink-0 relative aspect-[4/3] w-28 sm:w-40 overflow-hidden rounded-xl border-2 transition-[opacity,border-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456] ${index === currentIndex ? 'border-[#d8b456] opacity-100 ring-2 ring-[#d8b456]/50' : 'border-transparent opacity-60 hover:opacity-100'}`}
            onClick={() => onGoToSlide(index)}
            style={{ scrollSnapAlign: 'center' }}
          >
            <Image src={image.src} alt="" aria-hidden="true" fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

interface CarouselProgressBarProps {
  currentIndex: number
  isRunning: boolean
}

function CarouselProgressBar({ currentIndex, isRunning }: CarouselProgressBarProps) {
  return (
    <div className="absolute inset-x-0 top-0 z-10 h-1 overflow-hidden bg-white/20" aria-hidden="true">
      <div
        key={currentIndex}
        className="carousel-progress h-full bg-[#d8b456]"
        style={{
          animationDuration: `${AUTO_PLAY_DELAY}ms`,
          animationPlayState: isRunning ? 'running' : 'paused',
        }}
      />
    </div>
  )
}

interface CarouselSlideProps {
  image: typeof IMAGES[0]
  index: number
  currentIndex: number
  totalSlides: number
}

function CarouselSlide({ image, index, currentIndex, totalSlides }: CarouselSlideProps) {
  const isActive = index === currentIndex
  return (
    <div
      className={`absolute inset-0 h-full w-full overflow-hidden transition-opacity duration-500 ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} de ${totalSlides}`}
      aria-hidden={!isActive}
    >
<Image src={image.src} alt={isActive ? image.alt : ''} fill priority={isActive || index === (currentIndex + 1) % totalSlides} className="object-cover" draggable="false" />
    </div>
  )
}

interface CarouselControlsProps {
  onPrev: () => void
  onNext: () => void
}

function CarouselControls({ onPrev, onNext }: CarouselControlsProps) {
  return (
    <>
      <button
        type="button"
        className="absolute left-4 top-1/2 -translate-y-1/2 hidden sm:flex h-12 w-12 place-items-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-[#d8b456] hover:bg-black/70 hover:text-[#d8b456] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456] focus-visible:ring-offset-2 focus-visible:ring-offset-black/50"
        aria-label="Foto anterior"
        onClick={onPrev}
      >
        <ChevronLeft size={24} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex h-12 w-12 place-items-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-[#d8b456] hover:bg-black/70 hover:text-[#d8b456] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456] focus-visible:ring-offset-2 focus-visible:ring-offset-black/50"
        aria-label="Próxima foto"
        onClick={onNext}
      >
        <ChevronRight size={24} aria-hidden="true" />
      </button>
    </>
  )
}

function useCarouselPlayback(currentIndex: number, nextSlide: () => void) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isDocumentVisible, setIsDocumentVisible] = useState(true)
  const remainingDelayRef = useRef(AUTO_PLAY_DELAY)
  const timerStartedAtRef = useRef<number | null>(null)
  const previousIndexRef = useRef(currentIndex)
  const isAutoAdvanceActive = isPlaying && !isHovered && !isFocused && isDocumentVisible

  useEffect(() => {
    if (previousIndexRef.current !== currentIndex) {
      previousIndexRef.current = currentIndex
      remainingDelayRef.current = AUTO_PLAY_DELAY
    }

    if (!isAutoAdvanceActive) return

    const delay = remainingDelayRef.current
    timerStartedAtRef.current = performance.now()
    const timeoutId = window.setTimeout(nextSlide, delay)
    return () => {
      window.clearTimeout(timeoutId)
      if (timerStartedAtRef.current !== null) {
        remainingDelayRef.current = Math.max(
          0,
          delay - (performance.now() - timerStartedAtRef.current),
        )
        timerStartedAtRef.current = null
      }
    }
  }, [currentIndex, isAutoAdvanceActive, nextSlide])

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(document.visibilityState === 'visible')
    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) setIsPlaying(false)
    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPlaying(false)
    }
    motionPreference.addEventListener('change', handlePreferenceChange)
    return () => motionPreference.removeEventListener('change', handlePreferenceChange)
  }, [])

  const togglePlay = useCallback(() => {
    setIsFocused(false)
    setIsPlaying((playing) => !playing)
  }, [])

  return { isPlaying, isAutoAdvanceActive, setIsHovered, setIsFocused, togglePlay }
}

export default function FimatheExperience() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const touchStartRef = useRef<number | null>(null)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % IMAGES.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length)
  }, [])

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index)
  }, [])

  const playback = useCarouselPlayback(currentIndex, nextSlide)

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    const touchStart = touchStartRef.current
    if (touchStart === null) return
    const touchX = e.touches[0].clientX
    const diff = touchStart - touchX
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide()
      else prevSlide()
      touchStartRef.current = null
    }
  }

  const handleTouchEnd = () => {
    touchStartRef.current = null
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prevSlide()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      nextSlide()
    } else if (event.key === ' ') {
      event.preventDefault()
      playback.togglePlay()
    }
  }

  return (
    <section className="bg-[#081321] py-20" aria-labelledby="experience-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#d8b456]">Fimathe Experience</p>
            <h2 id="experience-title" className="text-3xl font-semibold text-white sm:text-4xl tracking-tight">Aprendizado que acontece junto</h2>
            <p className="mt-4 text-base leading-7 text-[#bdc8d6]">Um pouco da comunidade, dos encontros e da experiência por trás do Método Fimathe.</p>
          </div>
          <div className="text-sm text-[#8a8a8d]">
            <span className="font-semibold text-white">{String(currentIndex + 1).padStart(2, '0')}</span>
            <span className="mx-2 text-white/30">/</span>
            <span>{IMAGES.length}</span>
          </div>
        </div>

        <div className="w-full">
          <div
            className="relative w-full max-w-full overflow-hidden rounded-2xl border border-[#3a3a3c] bg-[#1e1e1e] touch-pan-y focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
            role="region"
            aria-roledescription="carousel"
            aria-label="Galeria de fotos do Fimathe Experience"
            aria-live={playback.isAutoAdvanceActive ? 'off' : 'polite'}
            tabIndex={0}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={() => playback.setIsHovered(true)}
            onMouseLeave={() => playback.setIsHovered(false)}
            onFocus={() => playback.setIsFocused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                playback.setIsFocused(false)
              }
            }}
            onKeyDown={handleKeyDown}
          >
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <CarouselProgressBar currentIndex={currentIndex} isRunning={playback.isAutoAdvanceActive} />

              <div className="absolute inset-0">
                {IMAGES.map((image, index) => (
                  <CarouselSlide
                    key={image.src}
                    image={image}
                    index={index}
                    currentIndex={currentIndex}
                    totalSlides={IMAGES.length}
                  />
                ))}
                <CarouselControls onPrev={prevSlide} onNext={nextSlide} />
              </div>
            </div>

            <CarouselNavigation
              currentIndex={currentIndex}
              totalSlides={IMAGES.length}
              isPlaying={playback.isPlaying}
              onGoToSlide={goToSlide}
              onTogglePlay={playback.togglePlay}
            />
          </div>

          <CarouselThumbnails
            images={IMAGES}
            currentIndex={currentIndex}
            onGoToSlide={goToSlide}
          />
        </div>
      </div>
    </section>
  )
}
