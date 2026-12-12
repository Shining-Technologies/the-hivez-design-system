var e=`import { Check, TriangleAlert } from '@/components/icons/icons'

import { Badge } from '@/components/ui/badge'

/** \`sm\` is 20px / 11px (rows, cards, tags beside a name); \`md\` is 22px / 12px (headers, detail panes, an item's status). */
export default function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="sm" tone="success" dot>
        sm
      </Badge>
      <Badge tone="success" dot>
        md (default)
      </Badge>
      <Badge size="sm" tone="warning" icon={<TriangleAlert />}>
        With a glyph
      </Badge>
      <Badge tone="success" icon={<Check />}>
        With a glyph
      </Badge>
      <Badge size="sm" tone="brand" emphasis="solid">
        New
      </Badge>
      <Badge size="sm" emphasis="outline">
        Guest
      </Badge>
    </div>
  )
}
`;export{e as default};