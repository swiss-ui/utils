// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import type { SwissToken, SwissTokenMap } from './types'

export type { SwissToken, SwissTokenMap }

/** Reads the computed value of a CSS custom property at runtime. */
export function getCssVar(token: SwissToken): string {
  if (typeof window === 'undefined') return ''
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim()
}

/** Sets a CSS custom property on a given element, or :root if omitted. */
export function setCssVar(token: SwissToken, value: string, element?: HTMLElement): void {
  const target = element ?? document.documentElement
  target.style.setProperty(token, value)
}

/** Generates an inline styles object for overriding design tokens. */
export function createThemeVars(overrides: SwissTokenMap): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [token, value] of Object.entries(overrides)) {
    if (value !== undefined) {
      result[token] = value
    }
  }
  return result
}
