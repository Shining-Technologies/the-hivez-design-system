var e=`import { DotBadge } from '@/components/ui/dot-badge'

// FIX(badge-b5): Before: four DotBadges carried a label and the same word printed beside them (a screen
// reader said it twice). After: those are decorative; the small dot keeps its own label.

/** A dot needs words: \`label\` is read by a screen reader. \`decorative\` where the text beside it or the host control already names the state. */
export default function Dots() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-body">
      <span className="inline-flex items-center gap-2">
        <DotBadge tone="danger" decorative pulse /> Recording
      </span>
      <span className="inline-flex items-center gap-2">
        <DotBadge tone="success" decorative /> Online
      </span>
      <span className="inline-flex items-center gap-2">
        <DotBadge tone="warning" decorative /> Away
      </span>
      <span className="inline-flex items-center gap-2">
        <DotBadge tone="brand" size="sm" label="Unread" /> Small, with its own words
      </span>
      <span className="inline-flex items-center gap-2">
        <DotBadge tone="info" decorative /> Named by the row
      </span>
      <span className="inline-flex items-center gap-2">
        <DotBadge tone="neutral" decorative /> Offline
      </span>
    </div>
  )
}
`;export{e as default};