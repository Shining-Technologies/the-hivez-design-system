var e=`import { Check, Lock, Star } from '@/components/icons/icons'

import { Badge } from '@/components/ui/badge'

// FIX(badge-b5): Before: legacy \`variant\` names and a glyph dropped in as a child. After: tone and emphasis, and the
// glyph through the \`icon\` prop (decorative; the words carry the status).

/** Two sizes, an optional leading glyph, and a \`spinner\` for a busy state. */
export default function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="brand">Default size</Badge>
      <Badge tone="brand" size="sm">
        sm
      </Badge>
      <Badge tone="success" icon={<Check />}>
        Done
      </Badge>
      <Badge icon={<Lock />}>Private</Badge>
      <Badge emphasis="outline" icon={<Star />}>
        12
      </Badge>
      <Badge tone="warning" spinner>
        Saving…
      </Badge>
    </div>
  )
}
`;export{e as default};