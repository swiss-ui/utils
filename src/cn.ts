// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | { [key: string]: boolean | null | undefined }

function flatten(value: ClassValue): string {
  if (!value && value !== 0) return ''
  if (typeof value === 'string') return value
  if (typeof value === 'number') return String(value)
  if (typeof value === 'boolean') return ''
  if (Array.isArray(value)) {
    return value.map(flatten).filter(Boolean).join(' ')
  }
  if (typeof value === 'object') {
    return Object.entries(value)
      .filter(([, v]) => Boolean(v))
      .map(([k]) => k)
      .join(' ')
  }
  return ''
}

/** Merges CSS class names, filtering falsy values and resolving conditional objects. */
export function cn(...classes: ClassValue[]): string {
  return classes.map(flatten).filter(Boolean).join(' ')
}
