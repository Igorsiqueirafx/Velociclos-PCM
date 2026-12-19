import { act, render, screen } from '@testing-library/react'
import HomeHero from './HomeHero'

describe('HomeHero market word', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function setMotionPreference(matches: boolean) {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: vi.fn(() => ({
        matches,
        media: '(prefers-reduced-motion: no-preference)',
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  }

  it('cycles through the requested market terms when motion is allowed', () => {
    setMotionPreference(true)
    render(<HomeHero />)

    const heading = screen.getByRole('heading', { level: 1 })
    const getAnimatedTerm = () => {
      const term = heading.querySelector<HTMLElement>('[data-market-term]')
      if (!term) throw new Error('The rotating market term is missing')
      return term
    }

    expect(getAnimatedTerm()).toHaveTextContent('Mercado')
    expect(heading).toHaveAccessibleName('Opere o Mercado 24/7 com Velociclos PCM')

    for (const term of ['Forex', 'Ouro', 'Gráfico', 'Dólar', 'Libra', 'Euro', 'Yen', 'BTC']) {
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(getAnimatedTerm()).toHaveTextContent(term)
    }
  })

  it('keeps the static word when reduced motion is preferred', () => {
    setMotionPreference(false)
    render(<HomeHero />)

    const heading = screen.getByRole('heading', { level: 1 })
    act(() => {
      vi.advanceTimersByTime(26000)
    })

    expect(heading.querySelector('[data-market-term]')).toHaveTextContent('Mercado')
  })
})
