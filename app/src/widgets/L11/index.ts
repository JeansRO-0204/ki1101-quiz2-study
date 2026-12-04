// Widget definitions for L11. Lazy-loaded.
import { lazy } from 'react'
import type { WidgetDef } from '../../types'

export const widgets: WidgetDef[] = [
  {
    id: 'imf', title: 'Intermolecular forces', lecture: 'L11', size: { w: 780, h: 820 },
    blurb: 'Pick a molecule (or ion in water): is it polar? can it H-bond? which IMFs act, and which is strongest? Then rank 3–4 species by boiling point with the rule behind each step.',
    component: lazy(() => import('./IMF')),
  },
  {
    id: 'vapor-eq', title: 'Evaporation & dynamic equilibrium', lecture: 'L11', size: { w: 760, h: 820 },
    blurb: 'Drag the escape-energy line on the kinetic-energy curve, change T, compare weak vs strong IMFs, then watch a closed flask reach evaporation = condensation. Predict-then-reveal questions.',
    component: lazy(() => import('./VaporEq')),
  },
]
