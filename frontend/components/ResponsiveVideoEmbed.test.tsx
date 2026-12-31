import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ResponsiveVideoEmbed from './ResponsiveVideoEmbed'

describe('ResponsiveVideoEmbed', () => {
  it('does not contact the player until the visitor activates it', async () => {
    const user = userEvent.setup()
    render(
      <ResponsiveVideoEmbed
        videoId="abc_1234567"
        title="Aula de exemplo"
        poster="https://img.youtube.com/vi/abc_1234567/hqdefault.jpg"
        startTime={45}
      />
    )

    expect(screen.queryByTitle('Aula de exemplo')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Carregar player de vídeo: Aula de exemplo' }))

    const iframe = screen.getByTitle<HTMLIFrameElement>('Aula de exemplo')
    expect(screen.getByText('Carregando vídeo...')).toBeInTheDocument()
    const playerUrl = new URL(iframe.src)
    expect(playerUrl.origin).toBe('https://www.youtube-nocookie.com')
    expect(playerUrl.pathname).toBe('/embed/abc_1234567')
    expect(playerUrl.searchParams.get('start')).toBe('45')
    expect(iframe).toHaveAttribute('allowfullscreen')

    fireEvent.load(iframe)
    expect(screen.queryByText('Carregando vídeo...')).not.toBeInTheDocument()
  })

  it('preserves click-to-play activation and video completion callbacks', () => {
    const onReady = vi.fn()
    const onEnded = vi.fn()
    render(
      <ResponsiveVideoEmbed
        videoId="abc_1234567"
        title="Aula de exemplo"
        autoplay
        activateOnMount
        onReady={onReady}
        onEnded={onEnded}
      />
    )

    const iframe = screen.getByTitle<HTMLIFrameElement>('Aula de exemplo')
    expect(iframe).toBeInTheDocument()
    expect(new URL(iframe.src).searchParams.get('autoplay')).toBe('1')

    fireEvent.load(iframe)
    expect(onReady).toHaveBeenCalledOnce()

    act(() => {
      window.dispatchEvent(new MessageEvent('message', {
        data: JSON.stringify({ event: 'infoDelivery', info: { event: 'videoEnd' } }),
      }))
    })
    expect(onEnded).toHaveBeenCalledOnce()
  })
})
