'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { CirclePlay, Menu, X } from 'lucide-react'

const primaryNavigation = [
  { name: 'Início', href: '/' },
  { name: 'Cursos', href: '/cursos' },
  { name: 'Vídeos', href: '/cursos/videos' },
  { name: 'Método', href: '/metodo-fimathe' },
  { name: 'Artigos', href: '/artigos' },
]

const secondaryNavigation = [
  { name: 'EA', href: '/ea' },
  { name: 'Documentação', href: '/metodo-fimathe/documentacao' },
  { name: 'Certificados', href: '/certificados' },
  { name: 'Manual', href: '/manual' },
  { name: 'Relógio', href: '/relogio' },
  { name: 'Sitemap', href: '/sitemap' },
]

const navigation = [...primaryNavigation, ...secondaryNavigation]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const closeMenu = useCallback(() => setMobileMenuOpen(false), [])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#081321]/95 shadow-sm backdrop-blur-xl'
          : 'bg-[#081321]/85 backdrop-blur-lg'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Velociclos - Página inicial">
            <Image src="/logo f.png" alt="" width={32} height={32} className="h-9 w-9 object-contain drop-shadow-[0_0_8px_rgba(216,180,86,0.3)]" aria-hidden="true" />
            <span className="flex min-w-0 flex-col">
              <span className="text-lg font-semibold tracking-[-0.01em] text-white">Velociclos</span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[#d8b456] sm:block">
                Ambiente oficial Fimathe®
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Menu de navegação principal">
            {primaryNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                prefetch={false}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#c5ccd5] transition-colors duration-200 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456]"
              >
                {item.name}
              </Link>
            ))}
            <details className="group relative">
              <summary className="cursor-pointer list-none rounded-lg px-3 py-2 text-sm font-medium text-[#c5ccd5] transition-colors duration-200 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456]">
                Mais
              </summary>
              <div className="absolute right-0 top-full z-50 mt-2 min-w-52 rounded-xl border border-white/10 bg-[#0d1a2a] p-2 shadow-2xl">
                {secondaryNavigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    prefetch={false}
                    className="block rounded-lg px-3 py-2 text-sm text-[#c5ccd5] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </details>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/cursos"
              className="hidden rounded-full bg-[#d8b456] px-4 py-2 text-sm font-semibold text-[#081321] transition-colors hover:bg-[#e6c46c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081321] focus-visible:ring-[#d8b456] lg:inline-flex"
            >
              Explorar cursos
            </Link>
            <div className="md:hidden">
            <button
              type="button"
              className="rounded-lg p-2 text-[#e5e5e5] transition-colors duration-200 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456]"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
            </div>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="space-y-1 border-t border-white/10 bg-[#081321] px-4 py-4 md:hidden" aria-label="Menu mobile">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              prefetch={false}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-[#c5ccd5] transition-colors duration-200 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456]"
              onClick={closeMenu}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4">
            <Link
              href="/cursos"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d8b456] py-3 font-semibold text-[#081321] transition-colors duration-200 hover:bg-[#e6c46c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={closeMenu}
            >
              <CirclePlay size={18} aria-hidden="true" />
              <span>Explorar cursos</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}