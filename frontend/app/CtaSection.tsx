import AppleButton from '@/components/AppleButton'
import { ArrowRight } from 'lucide-react'

export default function CtaSection() {
  return (
    <section className="border-t border-white/10 bg-[#0d1a2a] py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-balance mb-4 text-4xl font-semibold tracking-tight text-white">
          Pronto para começar?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-[#bdc8d6]">
          Explore nossos cursos e comece sua jornada no mercado financeiro hoje mesmo.
        </p>
        <AppleButton href="/cursos" size="lg">
          <span>Explorar cursos</span>
          <ArrowRight aria-hidden="true" size={18} />
        </AppleButton>
      </div>
    </section>
  )
}
