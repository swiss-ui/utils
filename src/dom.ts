// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

type Theme = 'light' | 'dark'

/** Sets the data-theme attribute on an element (or :root if omitted). */
export function setDataTheme(theme: Theme, element?: HTMLElement): void {
  const target = element ?? document.documentElement
  target.setAttribute('data-theme', theme)
}

/** Reads the current data-theme attribute value, or null if not set. */
export function getDataTheme(element?: HTMLElement): Theme | null {
  const target = element ?? document.documentElement
  const value = target.getAttribute('data-theme')
  if (value === 'light' || value === 'dark') return value
  return null
}

/** Toggles between light and dark themes. Defaults to dark when no theme is set. Returns the new theme. */
export function toggleDataTheme(element?: HTMLElement): Theme {
  const next: Theme = getDataTheme(element) === 'dark' ? 'light' : 'dark'
  setDataTheme(next, element)
  return next
}
