// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, expect, it } from 'vitest'
import { cn } from '../src/cn'

describe('cn', () => {
  it('joins strings', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })

  it('returns empty string with no arguments', () => {
    expect(cn()).toBe('')
  })

  it('filters null and undefined', () => {
    expect(cn('a', null, undefined, 'b')).toBe('a b')
  })

  it('filters false', () => {
    expect(cn('a', false, 'b')).toBe('a b')
  })

  it('resolves object keys where value is truthy', () => {
    expect(cn({ active: true, hidden: false })).toBe('active')
  })

  it('resolves object with null values', () => {
    expect(cn({ active: true, hidden: null })).toBe('active')
  })

  it('joins flat arrays', () => {
    expect(cn(['a', 'b'], 'c')).toBe('a b c')
  })

  it('joins nested arrays', () => {
    expect(cn(['a', ['b', 'c']])).toBe('a b c')
  })

  it('handles mixed types', () => {
    expect(cn('base', { active: true, hidden: false }, ['extra', undefined])).toBe(
      'base active extra',
    )
  })

  it('handles deeply nested falsy values in arrays', () => {
    expect(cn([null, [false, ['visible']]])).toBe('visible')
  })
})
