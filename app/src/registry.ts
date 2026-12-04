// Central widget registry: Learn sections, Practice tasks and Workspace panels look widgets up by id here.
import type { WidgetDef } from './types'
import { widgets as L7 } from './widgets/L7'
import { widgets as L8 } from './widgets/L8'
import { widgets as L9 } from './widgets/L9'
import { widgets as L10 } from './widgets/L10'
import { widgets as L11 } from './widgets/L11'
import { widgets as L12 } from './widgets/L12'
import { widgets as tools } from './widgets/tools'
import { panels as quiz } from './practice/panels'

export const WIDGETS: WidgetDef[] = [...quiz, ...L7, ...L8, ...L9, ...L10, ...L11, ...L12, ...tools]
export const WIDGET = new Map(WIDGETS.map((w) => [w.id, w]))
