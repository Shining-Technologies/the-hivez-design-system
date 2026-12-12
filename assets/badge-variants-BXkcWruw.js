var e=`import { Badge } from '@/components/ui/badge'
import type { BadgeEmphasis, BadgeTone } from '@/components/ui/badge-variants'

// FIX(badge-b5): Before: the legacy \`variant\` names (default, secondary, outline, brand, success, warning, danger,
// destructive). After: the tones, one each, plus the outline and solid emphases. The full set is on the Badge page.
const SHOWN: { tone: BadgeTone; emphasis?: BadgeEmphasis; label: string }[] = [
  { tone: 'neutral', label: 'neutral' },
  { tone: 'neutral', emphasis: 'outline', label: 'outline' },
  { tone: 'info', label: 'info' },
  { tone: 'success', label: 'success' },
  { tone: 'warning', label: 'warning' },
  { tone: 'danger', label: 'danger' },
  { tone: 'brand', label: 'brand' },
  { tone: 'brand', emphasis: 'solid', label: 'solid' },
]

/** Status and count chips. The tone is the meaning; success, warning and danger are tints with their own readable ink. */
export default function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {SHOWN.map((b) => (
        <Badge key={b.label} tone={b.tone} emphasis={b.emphasis}>
          {b.label}
        </Badge>
      ))}
    </div>
  )
}
`;export{e as default};