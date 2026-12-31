import { Activity, BookOpen, Users } from 'lucide-react'

export default function FeaturesSection() {
  return (
    <section className="border-y border-white/10 bg-[#0d1a2a] py-16 sm:py-20" aria-labelledby="benefits-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#d8b456]">Conheça a plataforma</p>
          <h2 id="benefits-title" className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Aprendizado e ferramentas para explorar o mercado
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          <article className="border-t border-white/15 pt-5">
            <div className="mb-6 flex items-center justify-between text-[#d8b456]">
              <span className="text-sm font-semibold tracking-[0.16em]">01</span>
              <BookOpen aria-hidden="true" size={22} strokeWidth={1.7} />
            </div>
            <h3 className="mb-3 text-xl font-semibold text-white">Estude no seu ritmo</h3>
            <p className="text-sm leading-6 text-[#bdc8d6]">
              Acesse cursos, vídeos e documentação sobre o Método Fimathe e as ferramentas da plataforma.
            </p>
          </article>
          <article className="border-t border-white/15 pt-5">
            <div className="mb-6 flex items-center justify-between text-[#d8b456]">
              <span className="text-sm font-semibold tracking-[0.16em]">02</span>
              <Activity aria-hidden="true" size={22} strokeWidth={1.7} />
            </div>
            <h3 className="mb-3 text-xl font-semibold text-white">Explore os recursos</h3>
            <p className="text-sm leading-6 text-[#bdc8d6]">
              Conheça materiais educativos sobre análise de mercado e automação de operações.
            </p>
          </article>
          <article className="border-t border-white/15 pt-5">
            <div className="mb-6 flex items-center justify-between text-[#d8b456]">
              <span className="text-sm font-semibold tracking-[0.16em]">03</span>
              <Users aria-hidden="true" size={22} strokeWidth={1.7} />
            </div>
            <h3 className="mb-3 text-xl font-semibold text-white">Veja a comunidade</h3>
            <p className="text-sm leading-6 text-[#bdc8d6]">
              Confira registros de encontros e eventos publicados na galeria Fimathe Experience.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
