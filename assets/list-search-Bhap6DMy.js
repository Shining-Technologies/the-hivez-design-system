var e=`import { useState } from 'react'

import { ListSearchField } from '@/components/shared/collection/ListSearchField'
import { NoMatchActions } from '@/components/shared/collection/NoMatchActions'

/**
 * The list search: an icon that expands into a field (Escape or the x folds it). It commits after a 250ms pause, so the
 * page filters on \`value\`. In a no-match state, \`NoMatchActions\` clears only what narrowed the list.
 */
export default function ListSearch() {
  const [q, setQ] = useState('')
  return (
    <div className="flex min-h-24 w-full flex-col items-start gap-3">
      <ListSearchField value={q} onCommit={setQ} placeholder="Search forms" />
      <span className="text-[11px] text-subtle-foreground">q: {q || 'none'}</span>
      {q !== '' && <NoMatchActions onClearSearch={() => setQ('')} />}
    </div>
  )
}
`;export{e as default};