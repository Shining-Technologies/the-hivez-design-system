var e=`import { Trash2 } from '@/components/icons/icons'

import { FilteredEmpty, PanelEmptyState } from '@/components/shared/feedback/EmptyState'

/** \`PanelEmptyState\` for a whole empty page (every Trash view); \`FilteredEmpty\` when filters hide everything. */
export default function EmptyStatePanels() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 max-lg:grid-cols-1">
      <PanelEmptyState icon={Trash2} title="Trash is empty" body="Anything you delete lands here, and you can restore it." />
      <div className="rounded-card border border-hairline bg-card">
        <FilteredEmpty onClear={() => undefined} />
      </div>
    </div>
  )
}
`;export{e as default};