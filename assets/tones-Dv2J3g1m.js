var e=`import { Badge } from '@/components/ui/badge'
import type { BadgeEmphasis, BadgeTone } from '@/components/ui/badge-variants'

const ROWS: { tone: BadgeTone; label: string; emphases: BadgeEmphasis[] }[] = [
  { tone: 'neutral', label: 'Kind', emphases: ['soft', 'outline'] },
  { tone: 'info', label: 'In progress', emphases: ['soft'] },
  { tone: 'success', label: 'Active', emphases: ['soft'] },
  { tone: 'warning', label: 'In review', emphases: ['soft'] },
  { tone: 'danger', label: 'Overdue', emphases: ['soft', 'solid'] },
  { tone: 'brand', label: 'Mine', emphases: ['soft', 'outline', 'solid'] },
]

/** Tone is the meaning; emphasis is how loud. Soft is the default; outline is neutral and brand only; solid is brand and danger only. */
export default function Tones() {
  return (
    <div className="grid w-full min-w-0 grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 text-caption text-muted-foreground">
      {ROWS.map((row) => (
        <div key={row.tone} className="contents">
          <span className="tabular-nums">{row.tone}</span>
          <span className="flex min-w-0 flex-wrap items-center gap-2">
            {row.emphases.map((emphasis) => (
              <Badge key={emphasis} tone={row.tone} emphasis={emphasis}>
                {row.label}
                {emphasis === 'soft' ? '' : \` · \${emphasis}\`}
              </Badge>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}
`;export{e as default};