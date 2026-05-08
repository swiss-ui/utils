// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

type VariantShape = Record<string, Record<string, string>>

type CompoundVariant<V extends VariantShape> = {
  [K in keyof V]?: keyof V[K]
} & {
  class: string
}

export interface VariantConfig<V extends VariantShape> {
  base?: string
  variants?: V
  compoundVariants?: CompoundVariant<V>[]
  defaultVariants?: {
    [K in keyof V]?: keyof V[K]
  }
}

export type VariantProps<V extends VariantShape> = {
  [K in keyof V]?: keyof V[K]
}

/**
 * Creates a type-safe variant resolver for component styling.
 *
 * @example
 * const button = swiss({
 *   base: 'swiss-button',
 *   variants: {
 *     size: { sm: 'swiss-button--sm', md: 'swiss-button--md' },
 *     variant: { primary: 'swiss-button--primary', ghost: 'swiss-button--ghost' },
 *   },
 *   defaultVariants: { size: 'md', variant: 'primary' },
 * })
 * button({ size: 'sm' }) // 'swiss-button swiss-button--sm swiss-button--primary'
 */
export function swiss<V extends VariantShape>(
  config: VariantConfig<V>,
): (props?: VariantProps<V>) => string {
  return (props?: VariantProps<V>): string => {
    const classes: string[] = []

    if (config.base) {
      classes.push(config.base)
    }

    if (config.variants) {
      for (const key of Object.keys(config.variants) as (keyof V)[]) {
        const variantMap = config.variants[key as string] as Record<string, string>
        const value = props?.[key] ?? config.defaultVariants?.[key]
        if (value !== undefined && value !== null) {
          const className = variantMap[value as string]
          if (className) classes.push(className)
        }
      }
    }

    if (config.compoundVariants) {
      for (const compound of config.compoundVariants) {
        const { class: compoundClass, ...conditions } = compound as { class: string } & Record<string, unknown>
        const matches = Object.entries(conditions).every(([key, expected]) => {
          const actual = props?.[key as keyof V] ?? config.defaultVariants?.[key as keyof V]
          return actual === expected
        })
        if (matches) classes.push(compoundClass)
      }
    }

    return classes.filter(Boolean).join(' ')
  }
}
