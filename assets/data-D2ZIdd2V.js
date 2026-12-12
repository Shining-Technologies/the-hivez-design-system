var e=`import { Badge } from '@/components/ui/badge'
import { LABEL_COLORS, labelColorChip } from '@/features/tracker/data/labelColor'

/** \`tone="data"\` is the 8px chip and paints no colour of its own: the colour is data, passed from its palette file as \`className\`. */
export default function DataTags() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone="data" size="sm">
        No colour
      </Badge>
      {LABEL_COLORS.slice(0, 5).map((color) => (
        <Badge key={color} tone="data" size="sm" className={labelColorChip(color)}>
          {color}
        </Badge>
      ))}
    </div>
  )
}
`;export{e as default};