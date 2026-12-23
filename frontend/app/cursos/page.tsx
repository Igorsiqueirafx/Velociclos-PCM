import type { Metadata } from 'next'
import Link from 'next/link'
import ResponsiveVideoEmbed from '@/components/ResponsiveVideoEmbed'
import AppleButton from '@/components/AppleButton'
import { HistoryHero, HistoryStory } from './HistorySections'

export const metadata: Metadata = {
  title: 'A História da Fimathe - Velociclos PCM',
  description: 'Conheça a história, a metodologia e o legado da Fimathe, criada por Marcelo Ferreira.',
  openGraph: {
    title: 'A História da Fimathe - Velociclos PCM',
    description: 'Um olhar sobre a origem, o desenvolvimento e o legado da metodologia Fimathe.',
    type: 'website',
    images: [{ url: '/fimathe-history/marcelo-ferreira-estudio.png', alt: 'Marcelo Ferreira em estúdio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A História da Fimathe - Velociclos PCM',
    description: 'Conheça a história, a metodologia e o legado da Fimathe.',
    images: ['/fimathe-history/marcelo-ferreira-estudio.png'],
  },
}

export default function CursosPage() {
  return (
    <div className="overflow-hidden bg-[#0a0a0a] text-[#f2f2f7]">
      <HistoryHero />
      <HistoryStory />

      <section
        id="filme-da-historia"
        className="scroll-mt-16 border-y border-white/10 bg-[#121212] py-16 sm:py-24"
        aria-labelledby="film-title"
      >
        <div className="container mx-auto grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-8">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#93c5fd]">
              Em vídeo
            </p>
            <h2 id="film-title" className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Fimathe: o legado de Marcelo Ferreira.
            </h2>
            <p className="mt-5 text-pretty text-base leading-7 text-[#c6c6c8]">
              Assista ao vídeo sobre a história e o legado da Fimathe, disponível nesta plataforma.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <ResponsiveVideoEmbed
              videoId="HM0cOcrXwaM"
              title="Fimathe: o legado de Marcelo Ferreira"
              params={{ disablekb: '0', fs: '1' }}
            />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="next-steps-title">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 border-t border-white/10 pt-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#93c5fd]">
                Continue explorando
              </p>
              <h2 id="next-steps-title" className="text-balance text-3xl font-semibold text-white sm:text-4xl">
                A história é o começo.
              </h2>
              <p className="mt-4 text-pretty text-base leading-7 text-[#c6c6c8]">
                Conheça os princípios do método ou explore os vídeos e momentos-chave da Fimathe.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <AppleButton href="/metodo-fimathe" size="lg">
                Conhecer o método
              </AppleButton>
              <Link
                href="/cursos/videos"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
              >
                Explorar vídeos
              </Link>
              <Link
                href="/cursos/momentos"
                className="inline-flex min-h-12 items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-[#d1d1d6] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
              >
                Momentos-chave
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
