var e=`import { useTheme } from '@/lib/ui/theme'
import { cn } from '@/lib/utils'

import { indexFamily, themeTokens } from '../../lib/tokens'

// Tailwind reads class names statically, so the radius utilities are spelled out; the VALUES shown next to them are read
// from index.css.
const RADII = [
  { token: '--radius-nested', cls: 'rounded-nested', use: 'a control inside an 8px control (active segment, checkbox)' },
  { token: '--radius-row', cls: 'rounded-row', use: 'sidebar rows, menu and select items, calendar days, table row washes' },
  { token: '--radius-tooltip', cls: 'rounded-tooltip', use: 'tooltips' },
  { token: '--radius-chip', cls: 'rounded-chip', use: 'chips, keys, 24 and 28px buttons' },
  { token: '--radius-field', cls: 'rounded-field', use: 'inputs, search fields, filter chips, select triggers' },
  { token: '--radius-menu', cls: 'rounded-menu', use: 'dropdown, select, popover and New menu panels' },
  { token: '--radius-control', cls: 'rounded-control', use: '36px buttons' },
  { token: '--radius-module', cls: 'rounded-module', use: 'the module page frame and card' },
  { token: '--radius-tile', cls: 'rounded-tile', use: 'item cards, Drive tiles, people tiles' },
  { token: '--radius-card', cls: 'rounded-card', use: 'content cards and surfaces' },
  { token: '--radius-dialog', cls: 'rounded-dialog', use: 'dialogs' },
  { token: '--radius-panel', cls: 'rounded-panel', use: 'Home panels, notification cards' },
  { token: '--radius-panel-lg', cls: 'rounded-panel-lg', use: 'the largest page panels' },
] as const

/** The role radii, smallest first: a corner is named by what the element is. */
export default function Radius() {
  const { themeId, scheme } = useTheme()
  const base = themeTokens(themeId, scheme).get('--radius')
  const ramp = indexFamily('--radius-')
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-muted-foreground">The shadcn base --radius is {base ?? ''} in this theme; sm / md / lg / xl derive from it.</p>
      <div className="flex flex-wrap items-end gap-5">
        {RADII.map((r) => (
          <div key={r.token} className="flex w-40 flex-col gap-2">
            <div className={cn('h-20 border border-strong bg-muted', r.cls)} />
            <code className="text-xs font-semibold">{r.cls}</code>
            <span className="tabular-nums text-[11px] text-subtle-foreground">
              {r.token}: {ramp.find((x) => x.name === r.token)?.value}
            </span>
            <span className="text-xs text-muted-foreground">{r.use}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
`;export{e as default};