// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, expect, it, beforeEach } from 'vitest'
import { getCssVar, setCssVar, createThemeVars } from '../src/tokens'

describe('getCssVar', () => {
  it('returns a string', () => {
    expect(typeof getCssVar('--color-text-primary')).toBe('string')
  })
})

describe('setCssVar', () => {
  beforeEach(() => {
    document.documentElement.style.removeProperty('--color-text-primary')
  })

  it('sets CSS variable on document root', () => {
    setCssVar('--color-text-primary', '#000000')
    expect(document.documentElement.style.getPropertyValue('--color-text-primary')).toBe('#000000')
  })

  it('sets CSS variable on a specific element', () => {
    const el = document.createElement('div')
    document.body.appendChild(el)
    setCssVar('--color-text-primary', '#ffffff', el)
    expect(el.style.getPropertyValue('--color-text-primary')).toBe('#ffffff')
    document.body.removeChild(el)
  })
})

describe('createThemeVars', () => {
  it('returns a record of token overrides', () => {
    const vars = createThemeVars({
      '--color-text-primary': '#000000',
      '--color-background-primary': '#ffffff',
    })
    expect(vars['--color-text-primary']).toBe('#000000')
    expect(vars['--color-background-primary']).toBe('#ffffff')
  })

  it('excludes undefined values', () => {
    const vars = createThemeVars({
      '--color-text-primary': '#000000',
      '--color-text-secondary': undefined,
    })
    expect('--color-text-secondary' in vars).toBe(false)
  })

  it('returns an empty object for empty input', () => {
    expect(createThemeVars({})).toEqual({})
  })
})
