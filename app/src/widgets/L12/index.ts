// Widget definitions for L12. Lazy-loaded.
import { lazy } from 'react'
import type { WidgetDef } from '../../types'

export const widgets: WidgetDef[] = [
  {
    id: 'unit-cell', title: 'Cubic unit cells', lecture: 'L12', size: { w: 820, h: 820 },
    blurb: 'Rotate simple, body-centred and face-centred cubic cells (and NaCl, CsCl, ZnS, CaF₂): count atoms per cell, relate edge length to radius, and compute density step by step.',
    component: lazy(() => import('./UnitCell')),
  },
  {
    id: 'bragg', title: 'X-ray diffraction (Bragg)', lecture: 'L12', size: { w: 780, h: 820 },
    blurb: 'Tilt the beam onto crystal planes and watch the reflected waves add up; solve nλ = 2d sin θ for d, θ or λ.',
    component: lazy(() => import('./Bragg')),
  },
  {
    id: 'phase', title: 'Phase diagrams & heating curves', lecture: 'L12', size: { w: 780, h: 800 },
    blurb: 'Drag a point over the water and CO₂ phase diagrams (triple point, critical point, supercritical region) and predict states and transitions; name each segment of a heating/cooling curve and compute q with m·c·ΔT and n·ΔH.',
    component: lazy(() => import('./Phase')),
  },
]
