// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, expect, it, beforeEach, afterEach } from 'vitest'
import { generateId, getFocusableElements } from '../src/a11y'

describe('generateId', () => {
  it('generates unique IDs on successive calls', () => {
    const id1 = generateId()
    const id2 = generateId()
    expect(id1).not.toBe(id2)
  })

  it('uses the provided prefix', () => {
    const id = generateId('dialog')
    expect(id.startsWith('dialog-')).toBe(true)
  })

  it('uses "swiss" as the default prefix', () => {
    const id = generateId()
    expect(id.startsWith('swiss-')).toBe(true)
  })

  it('has a numeric suffix', () => {
    const id = generateId('x')
    const suffix = id.replace('x-', '')
    expect(Number.isInteger(Number(suffix))).toBe(true)
  })
})

describe('getFocusableElements', () => {
  let container: HTMLElement

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
  })

  afterEach(() => {
    document.body.removeChild(container)
  })

  it('returns buttons, inputs, and links', () => {
    container.innerHTML = `
      <button>Click</button>
      <input type="text" />
      <a href="#">Link</a>
      <div>Not focusable</div>
    `
    const focusable = getFocusableElements(container)
    expect(focusable.length).toBe(3)
  })

  it('excludes disabled form elements', () => {
    container.innerHTML = `
      <button disabled>Disabled button</button>
      <input disabled type="text" />
      <button>Active</button>
    `
    const focusable = getFocusableElements(container)
    expect(focusable.length).toBe(1)
  })

  it('includes elements with non-negative tabindex', () => {
    container.innerHTML = `
      <div tabindex="0">Focusable div</div>
      <div tabindex="-1">Not in tab order</div>
    `
    const focusable = getFocusableElements(container)
    expect(focusable.length).toBe(1)
  })

  it('returns empty array for container with no focusable elements', () => {
    container.innerHTML = '<div><span>Text</span></div>'
    expect(getFocusableElements(container)).toHaveLength(0)
  })
})
