import { act, fireEvent, render, screen } from '@testing-library/react'
import FimatheExperience from './FimatheExperience'

function setReducedMotion(reduced: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: vi.fn(() => ({
      matches: reduced,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}

describe('FimatheExperience carousel', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    setReducedMotion(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function getCurrentSlideLabel() {
    const carousel = screen.getByRole('region', { name: 'Galeria de fotos do Fimathe Experience' })
    return carousel
      .querySelector('[aria-roledescription="slide"][aria-hidden="false"]')
      ?.getAttribute('aria-label')
  }

  it('pauses on hover and resumes with the remaining interval', () => {
    const { getByRole } = render(<FimatheExperience />)
    const carousel = getByRole('region', { name: 'Galeria de fotos do Fimathe Experience' })

    act(() => vi.advanceTimersByTime(2000))
    fireEvent.mouseEnter(carousel)
    act(() => vi.advanceTimersByTime(10000))
    expect(getCurrentSlideLabel()).toBe('1 de 11')

    fireEvent.mouseLeave(carousel)
    act(() => vi.advanceTimersByTime(3999))
    expect(getCurrentSlideLabel()).toBe('1 de 11')
    act(() => vi.advanceTimersByTime(1))
    expect(getCurrentSlideLabel()).toBe('2 de 11')
  })

  it('only handles arrow keys while the carousel itself is focused', () => {
    const { getByRole } = render(<FimatheExperience />)
    const carousel = getByRole('region', { name: 'Galeria de fotos do Fimathe Experience' })

    fireEvent.keyDown(document, { key: 'ArrowRight' })
    expect(getCurrentSlideLabel()).toBe('1 de 11')

    fireEvent.focus(carousel)
    fireEvent.keyDown(carousel, { key: 'ArrowRight' })
    expect(getCurrentSlideLabel()).toBe('2 de 11')
  })

  it('can explicitly resume autoplay while keyboard focus stays in the carousel', () => {
    const { getByRole } = render(<FimatheExperience />)
    const carousel = getByRole('region', { name: 'Galeria de fotos do Fimathe Experience' })

    fireEvent.focus(carousel)
    fireEvent.click(getByRole('button', { name: 'Pausar carrossel' }))
    fireEvent.click(getByRole('button', { name: 'Retomar carrossel' }))

    act(() => vi.advanceTimersByTime(6000))
    expect(getCurrentSlideLabel()).toBe('2 de 11')
  })

  it('does not autoplay when reduced motion is preferred', () => {
    setReducedMotion(true)
    render(<FimatheExperience />)

    act(() => vi.advanceTimersByTime(12000))
    expect(getCurrentSlideLabel()).toBe('1 de 11')
  })
})
