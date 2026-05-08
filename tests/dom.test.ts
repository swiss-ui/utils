// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, expect, it, beforeEach } from 'vitest'
import { setDataTheme, getDataTheme, toggleDataTheme } from '../src/dom'

describe('setDataTheme', () => {
  it('sets data-theme on document root', () => {
    setDataTheme('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('sets data-theme to light', () => {
    setDataTheme('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  it('sets data-theme on a specific element', () => {
    const el = document.createElement('div')
    setDataTheme('dark', el)
    expect(el.getAttribute('data-theme')).toBe('dark')
  })
})

describe('getDataTheme', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme')
  })

  it('returns null when no theme attribute is set', () => {
    expect(getDataTheme()).toBeNull()
  })

  it('returns "dark" when dark theme is set', () => {
    document.documentElement.setAttribute('data-theme', 'dark')
    expect(getDataTheme()).toBe('dark')
  })

  it('returns "light" when light theme is set', () => {
    document.documentElement.setAttribute('data-theme', 'light')
    expect(getDataTheme()).toBe('light')
  })

  it('returns null for an unknown theme value', () => {
    document.documentElement.setAttribute('data-theme', 'solarized')
    expect(getDataTheme()).toBeNull()
  })

  it('reads from a specific element', () => {
    const el = document.createElement('div')
    el.setAttribute('data-theme', 'dark')
    expect(getDataTheme(el)).toBe('dark')
  })
})

describe('toggleDataTheme', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme')
  })

  it('toggles from dark to light', () => {
    document.documentElement.setAttribute('data-theme', 'dark')
    expect(toggleDataTheme()).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  it('toggles from light to dark', () => {
    document.documentElement.setAttribute('data-theme', 'light')
    expect(toggleDataTheme()).toBe('dark')
  })

  it('defaults to dark when no theme is set', () => {
    expect(toggleDataTheme()).toBe('dark')
  })

  it('toggles on a specific element', () => {
    const el = document.createElement('div')
    el.setAttribute('data-theme', 'light')
    expect(toggleDataTheme(el)).toBe('dark')
    expect(el.getAttribute('data-theme')).toBe('dark')
  })
})
