// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    cn: 'src/cn.ts',
    tokens: 'src/tokens.ts',
    variants: 'src/variants.ts',
    responsive: 'src/responsive.ts',
    a11y: 'src/a11y.ts',
    dom: 'src/dom.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  treeshake: true,
  splitting: false,
})
