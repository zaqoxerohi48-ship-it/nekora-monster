import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import Home from '@/app/page'

test('the main content has a single named page heading', () => {
  render(<Home />)

  const main = screen.getByRole('main')
  expect(within(main).getByRole('heading', { level: 1 })).toHaveAccessibleName()
})
