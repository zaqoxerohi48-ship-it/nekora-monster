import { render, screen, within } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { expect, test } from 'vitest'
import messages from '../../../../messages/ru.json'
import Home from './page'

test('the main content has a single named page heading', () => {
  render(
    <NextIntlClientProvider locale="ru" messages={messages} timeZone="UTC">
      <Home />
    </NextIntlClientProvider>
  )

  const main = screen.getByRole('main')
  expect(within(main).getByRole('heading', { level: 1 })).toHaveAccessibleName()
})
