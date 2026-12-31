import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AppleCard from './AppleCard'

describe('AppleCard', () => {
  it('renders clickable cards as keyboard-operable buttons', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(
      <AppleCard onClick={onClick}>
        <span>Assistir à aula</span>
      </AppleCard>,
    )

    const button = screen.getByRole('button', { name: 'Assistir à aula' })
    await user.tab()
    expect(button).toHaveFocus()
    await user.keyboard('{Enter}')

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('keeps informational cards out of the button tab order', () => {
    render(<AppleCard>Conteúdo informativo</AppleCard>)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
