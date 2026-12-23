import Image from 'next/image'
import AppleButton from '@/components/AppleButton'
import HistoryPortrait from './HistoryPortrait'

const chapters = [
  {
    number: '01',
    id: undefined,
    title: 'O ponto de partida',
    description:
      'Marcelo Ferreira é o criador da metodologia Fimathe. Seu nome está no centro desta história: a de um método voltado à análise gráfica.',
  },
  {
    number: '02',
    id: 'desenvolvimento',
    title: 'Conhecimento em movimento',
    description:
      'Aulas, vídeos e materiais apresentam a metodologia em diferentes formatos, para que cada pessoa possa começar a conhecê-la no próprio ritmo.',
  },
  {
    number: '03',
    id: 'legado',
    title: 'Um legado compartilhado',
    description:
      'O legado ganha sentido quando o conhecimento pode ser explorado. Este espaço reúne caminhos para conhecer a história, entender o método e seguir aprendendo.',
  },
]

export function HistoryHero() {
  return (
    <section
      className="relative isolate flex min-h-[700px] items-end overflow-hidden md:min-h-[calc(100svh-4rem)] md:items-center"
      aria-labelledby="history-title"
    >
      <Image
        src="/fimathe-history/marcelo-ferreira-estudio.png"
        alt="Marcelo Ferreira em um estúdio com iluminação azul e verde."
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-[58%_center]"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/75 to-[#0a0a0a]/20 md:bg-gradient-to-r md:from-[#0a0a0a] md:via-[#0a0a0a]/85 md:to-transparent"
        aria-hidden="true"
      />
      <div className="container relative z-10 mx-auto w-full px-4 pb-14 pt-28 sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#93c5fd]">
            Fimathe <span className="text-white/50" aria-hidden="true">/</span> História
          </p>
          <h1
            id="history-title"
            className="max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-[5.5rem]"
          >
            A história
            <span className="block">da Fimathe.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-[#e5e5ea] sm:text-lg sm:leading-8">
            Um olhar sobre a metodologia criada por Marcelo Ferreira: sua origem, seu
            desenvolvimento e o conhecimento que continua sendo compartilhado.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <AppleButton href="#filme-da-historia" size="lg">
              <i className="fas fa-play" aria-hidden="true" />
              <span>Assistir à história</span>
            </AppleButton>
            <AppleButton href="/metodo-fimathe" variant="secondary" size="lg">
              Conhecer o método
            </AppleButton>
          </div>
          <nav className="mt-12 flex flex-wrap gap-x-7 gap-y-3" aria-label="Nesta página">
            <a className="text-sm text-[#d1d1d6] underline-offset-4 hover:text-white hover:underline" href="#origem">
              Origem
            </a>
            <a className="text-sm text-[#d1d1d6] underline-offset-4 hover:text-white hover:underline" href="#desenvolvimento">
              Desenvolvimento
            </a>
            <a className="text-sm text-[#d1d1d6] underline-offset-4 hover:text-white hover:underline" href="#legado">
              Legado
            </a>
          </nav>
        </div>
      </div>
      <span className="pointer-events-none absolute bottom-8 right-8 hidden text-right text-xs font-medium uppercase tracking-[0.18em] text-white/70 lg:block">
        Uma história em movimento
        <span className="mt-1 block normal-case tracking-normal text-white/60">Foto: Portal Fimathe</span>
      </span>
    </section>
  )
}

export function HistoryStory() {
  return (
    <section id="origem" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="story-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#93c5fd]">
              Uma história, três capítulos
            </p>
            <h2
              id="story-title"
              className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              De uma forma de olhar ao conhecimento compartilhado.
            </h2>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-[#c6c6c8] sm:text-lg sm:leading-8">
              A Fimathe é uma metodologia de análise gráfica criada por Marcelo Ferreira.
              Sua história pode ser conhecida pela origem, pelas ideias que dão forma ao
              método e pelos conteúdos que ajudam a apresentá-lo.
            </p>
            <a
              href="https://portalfimathe.com/marcelo-ferreira"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline decoration-[#0071e3] decoration-2 underline-offset-4 hover:text-[#bfdbfe]"
            >
              Ler a história oficial de Marcelo Ferreira
              <i className="fas fa-arrow-up-right-from-square text-xs" aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
          <HistoryPortrait />
        </div>

        <div className="mt-20 grid gap-10 border-t border-white/10 pt-8 md:mt-24 md:grid-cols-3 md:gap-8">
          {chapters.map((chapter) => (
            <article
              id={chapter.id}
              key={chapter.number}
              className="scroll-mt-24 border-t border-white/10 pt-5"
            >
              <p className="mb-5 text-sm font-medium tabular-nums text-[#93c5fd]">
                {chapter.number}
              </p>
              <h3 className="text-xl font-semibold text-white sm:text-2xl">{chapter.title}</h3>
              <p className="mt-4 text-pretty text-base leading-7 text-[#c6c6c8]">
                {chapter.description}
              </p>
            </article>
          ))}
        </div>

        <figure className="mt-16 sm:mt-20">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">
            <Image
              src="/fimathe-history/marcelo-ferreira-palco.jpg"
              alt="Marcelo Ferreira em um palco diante do público, com a identidade visual Fimathe ao fundo."
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-[#c6c6c8]">
            <span>Um registro público da trajetória da Fimathe.</span>
            <span>Fotografia: Portal Fimathe</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
