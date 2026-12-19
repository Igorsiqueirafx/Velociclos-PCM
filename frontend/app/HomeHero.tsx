'use client'

import AppleButton from '@/components/AppleButton'
import { logEvent } from '@/lib/logging'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const MARKET_WORDS = [
  { value: 'Mercado', color: 'text-[#d8b456]' },
  { value: 'Forex', color: 'text-[#64a9ff]' },
  { value: 'Ouro', color: 'text-[#e0b84c]' },
  { value: 'Gráfico', color: 'text-[#8cc8ff]' },
  { value: 'Dólar', color: 'text-[#57d99d]' },
  { value: 'Libra', color: 'text-[#bd9cff]' },
  { value: 'Euro', color: 'text-[#79a9ff]' },
  { value: 'Yen', color: 'text-[#ff9388]' },
  { value: 'BTC', color: 'text-[#ffad42]' },
] as const

const MARKET_WORD_INTERVAL_MS = 2600

export default function HomeHero() {
  const [motionAllowed, setMotionAllowed] = useState(false)
  const [marketWordIndex, setMarketWordIndex] = useState(0)
  const backgroundVideoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const updateMotionPreference = () => setMotionAllowed(motionPreference.matches)

    updateMotionPreference()
    motionPreference.addEventListener('change', updateMotionPreference)
    return () => motionPreference.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    if (!motionAllowed) return

    const intervalId = window.setInterval(() => {
      setMarketWordIndex((index) => (index + 1) % MARKET_WORDS.length)
    }, MARKET_WORD_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [motionAllowed])

  useEffect(() => {
    const video = backgroundVideoRef.current
    if (!video) return
    if (!motionAllowed) {
      video.pause()
      return
    }

    video.play().catch((error: unknown) => {
      if (error instanceof DOMException && ['AbortError', 'NotAllowedError'].includes(error.name)) return
      logEvent('home_hero_video_play_failed', 'error', 'Background video could not play', {
        errorName: error instanceof Error ? error.name : 'UnknownError',
        errorMessage: error instanceof Error ? error.message : String(error),
      })
    })
  }, [motionAllowed])

  const marketWord = MARKET_WORDS[marketWordIndex]

  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/bg-capa-marcelo.png"
          alt=""
          aria-hidden="true"
          fill
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <video
          ref={backgroundVideoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          aria-hidden="true"
          tabIndex={-1}
          autoPlay={motionAllowed}
          muted
          loop
          playsInline
          preload={motionAllowed ? 'metadata' : 'none'}
          poster="/bg-capa-marcelo.png"
        >
          <source src="/bg-metodo-fimathe.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#000000]/90 to-[#121212]/80" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[60vh]">
          <div className="flex flex-col gap-8">
            <h1
              aria-label="Opere o Mercado 24/7 com Velociclos PCM"
              className="text-balance text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white tracking-tighter"
            >
              <span className="block">
                Opere o{' '}
                <span className="inline-grid align-bottom whitespace-nowrap">
                  <span aria-hidden="true" className="invisible col-start-1 row-start-1">
                    Mercado
                  </span>
                  <span
                    key={marketWord.value}
                    data-market-term
                    aria-hidden="true"
                    className={`col-start-1 row-start-1 animate-fade-in-up transition-colors duration-300 motion-reduce:animate-none motion-reduce:transition-none ${marketWord.color}`}
                  >
                    {marketWord.value}
                  </span>
                </span>
              </span>
              <span className="mt-1 block text-[0.68em] leading-tight">24/7 com Velociclos PCM</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#b0b0b0] max-w-2xl leading-relaxed">
              Descubra o poder do trading automatizado com inteligência artificial.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="flex flex-col">
                <span className="text-2xl font-semibold text-[#0071e3]">Forex</span>
                <span className="text-sm text-[#8a8a8d] max-w-[140px]">Mercado cambial global</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold text-[#0071e3]">Ouro</span>
                <span className="text-sm text-[#8a8a8d] max-w-[140px]">Operações com XAU/USD</span>
              </div>
            </div>
            <div className="flex gap-6">
              <AppleButton href="/cursos" size="lg" aria-label="Ver cursos">
                Cursos
              </AppleButton>
              <AppleButton href="/ea" variant="primary" size="lg" aria-label="Conhecer o Expert Advisor Velociclos PCM">
                Saiba sobre o E.A.
              </AppleButton>
            </div>
          </div>

          <div className="relative flex justify-center" aria-hidden="true">
            <div className="relative glass-card rounded-2xl p-2 shadow-2xl hover:scale-[1.02] transition-transform duration-500">
              <Image
                src="/background marcelos.png"
                alt="Marcelo analisando gráficos"
                width={480}
                height={600}
                className="rounded-xl object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
