'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function HistoryPortrait() {
  const [unavailable, setUnavailable] = useState(false)

  return (
    <figure className="relative mx-auto aspect-[4/3] w-full max-w-[500px] overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">
      <div className="absolute inset-0">
        {unavailable ? (
          <div
            className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-[#c6c6c8]"
            role="img"
            aria-label="Retrato de Marcelo Ferreira indisponível"
          >
            <i className="fas fa-image text-2xl text-[#93c5fd]" aria-hidden="true" />
            <span className="text-sm">Imagem indisponível</span>
          </div>
        ) : (
          <Image
            src="/fimathe-history/marcelo-ferreira-perfil.jpeg"
            alt="Retrato de Marcelo Ferreira, criador da metodologia Fimathe"
            fill
            sizes="(max-width: 1024px) 100vw, 500px"
            className="object-cover object-[center_30%]"
            onError={() => setUnavailable(true)}
          />
        )}
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/75 via-transparent to-transparent"
        aria-hidden="true"
      />
      <figcaption className="absolute bottom-5 left-5 right-5 text-sm font-medium text-white">
        Marcelo Ferreira
        <span className="text-white/70"> · criador da Fimathe · Foto: Portal Fimathe</span>
      </figcaption>
    </figure>
  )
}
