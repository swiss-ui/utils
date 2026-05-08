// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, expect, it } from 'vitest'
import { swiss } from '../src/variants'

const button = swiss({
  base: 'btn',
  variants: {
    size: { sm: 'btn--sm', md: 'btn--md', lg: 'btn--lg' },
    variant: { primary: 'btn--primary', ghost: 'btn--ghost' },
  },
  defaultVariants: { size: 'md', variant: 'primary' },
})

describe('swiss', () => {
  it('applies base class', () => {
    expect(button()).toContain('btn')
  })

  it('applies default variants when called with no args', () => {
    expect(button()).toBe('btn btn--md btn--primary')
  })

  it('overrides a single variant', () => {
    expect(button({ size: 'sm' })).toBe('btn btn--sm btn--primary')
  })

  it('overrides multiple variants', () => {
    expect(button({ size: 'lg', variant: 'ghost' })).toBe('btn btn--lg btn--ghost')
  })

  it('works without a base class', () => {
    const noBase = swiss({
      variants: { size: { sm: 'sm', lg: 'lg' } },
    })
    expect(noBase({ size: 'sm' })).toBe('sm')
  })

  it('works with no variants at all', () => {
    const plain = swiss({ base: 'plain' })
    expect(plain()).toBe('plain')
  })

  it('applies compound variant when conditions match', () => {
    const comp = swiss({
      base: 'btn',
      variants: {
        size: { sm: 'btn--sm', lg: 'btn--lg' },
        variant: { primary: 'btn--primary', ghost: 'btn--ghost' },
      },
      compoundVariants: [{ size: 'sm', variant: 'primary', class: 'btn--sm-primary' }],
      defaultVariants: { size: 'sm', variant: 'primary' },
    })
    expect(comp()).toContain('btn--sm-primary')
  })

  it('does not apply compound variant when conditions do not match', () => {
    const comp = swiss({
      base: 'btn',
      variants: {
        size: { sm: 'btn--sm', lg: 'btn--lg' },
        variant: { primary: 'btn--primary', ghost: 'btn--ghost' },
      },
      compoundVariants: [{ size: 'sm', variant: 'primary', class: 'btn--sm-primary' }],
    })
    expect(comp({ size: 'lg', variant: 'primary' })).not.toContain('btn--sm-primary')
  })

  it('resolves compound variant using default variants', () => {
    const comp = swiss({
      base: 'btn',
      variants: {
        size: { sm: 'btn--sm', lg: 'btn--lg' },
        variant: { primary: 'btn--primary', ghost: 'btn--ghost' },
      },
      compoundVariants: [{ size: 'lg', variant: 'ghost', class: 'btn--lg-ghost' }],
      defaultVariants: { size: 'lg', variant: 'ghost' },
    })
    expect(comp()).toContain('btn--lg-ghost')
  })
})
