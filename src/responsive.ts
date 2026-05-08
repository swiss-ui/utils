// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import type { SwissBreakpoint } from './types'

export type { SwissBreakpoint }

const BREAKPOINT_VALUES: Record<SwissBreakpoint, string> = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

/** Returns a CSS media query string for a given breakpoint (min-width). */
export function createMediaQuery(breakpoint: SwissBreakpoint): string {
  return `(min-width: ${BREAKPOINT_VALUES[breakpoint]})`
}

/** Synchronously checks if the viewport matches a breakpoint. SSR-safe. */
export function matchesBreakpoint(breakpoint: SwissBreakpoint): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia(createMediaQuery(breakpoint)).matches
}

/** Subscribes to breakpoint changes. Returns an unsubscribe function. SSR-safe. */
export function onBreakpointChange(
  breakpoint: SwissBreakpoint,
  callback: (matches: boolean) => void,
): () => void {
  if (typeof window === 'undefined') return () => {}

  const query = window.matchMedia(createMediaQuery(breakpoint))
  const handler = (event: MediaQueryListEvent) => callback(event.matches)

  query.addEventListener('change', handler)
  return () => query.removeEventListener('change', handler)
}
