'use client'

import ResponsiveVideoEmbed from '@/components/ResponsiveVideoEmbed'
import Image from 'next/image'

type Aula = {
  id: string
  title: string
  videoId: string
}

const aulas: Aula[] = [
  { id: 'aula-01', title: 'AULA 01 - INTRODUÇÃO AO FOREX', videoId: 'L3XbYm_WOQA' },
  { id: 'aula-02', title: 'AULA 01 - ANÁLISE NO OURO', videoId: 'tgH0fjnGOlk' },
  { id: 'aula-03', title: 'AULA 02 - ANÁLISE NO OURO PART. 2', videoId: 'zlx26zrcDOg' },
  { id: 'aula-04', title: 'AULA 03 - ANÁLISE NO OURO PART. 3', videoId: 'ynkO0RpRrVo' },
  { id: 'aula-05', title: 'AULA 04 - ANÁLISE NO OURO PART. 4', videoId: 'SaR-4Dp_0AI' },
  { id: 'aula-06', title: 'AULA 05 - ANÁLISE NO OURO PART. 5', videoId: 'rYd_oE_z7vo' },
]

function FimatheExperienceGallery() {
  return (
    <section className="bg-[#081321] py-16 text-white sm:py-20" aria-labelledby="experience-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#e0b84c]">
            Fimathe Experience
          </p>
          <h2 id="experience-heading" className="text-balance font-serif text-3xl font-semibold tracking-tight sm:text-4xl gradient-text">
            Aprendizado que acontece junto.
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#c2cbd6] sm:text-base">
            Registros dos encontros, das aulas presenciais e da comunidade que fazem parte da experiência Fimathe.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <figure className="group relative min-h-[20rem] overflow-hidden rounded-2xl glass-card border border-white/10 hover-lift">
            <Image
              src="/carrossel/13.webp"
              alt="Marcelo Ferreira durante um encontro do Fimathe Experience"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081321]/90 via-transparent to-transparent" aria-hidden="true" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e0b84c]">
                Fimathe Experience
              </span>
              <p className="mt-2 text-lg font-semibold text-white sm:text-xl">Conhecimento compartilhado ao vivo</p>
            </figcaption>
          </figure>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl glass-card border border-white/10 hover-lift">
              <Image
                src="/carrossel/1.webp"
                alt="Participantes em um encontro presencial do Método Fimathe Experience"
                fill
                sizes="(max-width: 1024px) 50vw, 38vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081321]/85 via-transparent to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-white">
                Encontros presenciais
              </figcaption>
            </figure>

            <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl glass-card border border-white/10 hover-lift">
              <Image
                src="/carrossel/4.webp"
                alt="Participantes reunidos em um evento Fimathe"
                fill
                sizes="(max-width: 1024px) 50vw, 38vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081321]/85 via-transparent to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-white">
                Comunidade Fimathe
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function MetodoFimathePage() {
  return (
    <>
      <div className="bg-[#081321]">
        <section className="relative isolate overflow-hidden bg-[#081321] text-white" aria-label="Apresentação do Método Fimathe">
        <div className="absolute inset-0">
          <Image
            src="/bg-capa-marcelo.webp"
            alt=""
            fill
            className="object-cover opacity-30"
            aria-hidden="true"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081321] via-[#081321]/90 to-[#081321]/65" />
        </div>
        <div className="container relative z-10 mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="max-w-2xl glass-card rounded-3xl p-8 sm:p-12 hover-lift overflow-hidden">
              <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#e0b84c]">
                <span className="h-2 w-2 rounded-full bg-[#e0b84c]" aria-hidden="true" />
                Metodologia Fimathe®
              </p>
              <h1 className="text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Aprenda a ler o mercado com{' '}
                <span className="gradient-text">método</span>.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#c2cbd6] sm:text-lg">
                Conheça a metodologia criada por Marcelo Ferreira em aulas públicas e conteúdo oficial, no seu ritmo.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#playlist-heading"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#d8b456] px-6 text-sm font-semibold text-[#081321] transition-colors hover:bg-[#e6c46c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#081321]"
                >
                  Explorar aulas
                </a>
                <a
                  href="https://portalfimathe.com/series"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456]"
                >
                  Séries oficiais <span className="ml-2" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d1a2a] shadow-2xl">
              <div className="aspect-video">
                <ResponsiveVideoEmbed
                  videoId="HM0cOcrXwaM"
                  title="Fimathe: o legado de Marcelo Ferreira"
                  poster="/bg-capa-marcelo.webp"
                  params={{ showinfo: '0', iv_load_policy: '3', disablekb: '0', fs: '1' }}
                />
              </div>
              <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#e0b84c]">Em destaque</p>
                  <h2 className="mt-1 text-base font-semibold text-white sm:text-lg">O legado de Marcelo Ferreira</h2>
                </div>
                <p className="text-sm text-[#aeb9c6]">Player carregado quando você ativa.</p>
              </div>
            </div>
          </div>
        </div>
        </section>

      <section className="bg-[#f4f2ec] py-16 text-[#101b2a] sm:py-20" aria-labelledby="playlist-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 border-b border-[#101b2a]/15 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#80631e]">Aulas públicas</p>
              <h2 id="playlist-heading" className="text-balance font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Estude o Método Fimathe
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-[#455163] sm:text-base">
              Escolha uma aula para assistir. O player só se conecta ao serviço de vídeo depois da sua ativação.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {aulas.map((aula) => (
              <article key={aula.id} className="group min-w-0 glass-card rounded-xl hover-lift overflow-hidden">
                <div className="aspect-video overflow-hidden border border-[#101b2a]/15 bg-[#101b2a] shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                  <ResponsiveVideoEmbed
                    videoId={aula.videoId}
                    title={aula.title}
                    poster="/bg-capa-marcelo.webp"
                    params={{ showinfo: '0', iv_load_policy: '3', disablekb: '0', fs: '1' }}
                  />
                </div>
                <div className="pt-4 p-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#80631e]">Método Fimathe®</span>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#101b2a] line-clamp-2">
                    {aula.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-[#101b2a]/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-6 text-[#455163]">
              Mais séries, artigos e materiais estão disponíveis nos canais oficiais da Fimathe.
            </p>
            <a
              href="https://portalfimathe.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-[#101b2a] underline decoration-[#b28a2e] decoration-2 underline-offset-4 transition-colors hover:text-[#80631e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#80631e] sm:self-auto"
            >
              Acessar Portal Fimathe <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <FimatheExperienceGallery />

      <section className="bg-[#081321] py-8 text-[#aeb9c6]" aria-label="Aviso de risco">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs leading-5 sm:text-sm">
            Conteúdo educacional. Operar no mercado financeiro envolve riscos e pode resultar em perda de capital. Resultados passados não garantem resultados futuros.
          </p>
        </div>
      </section>
      </div>
    </>
  )
}
