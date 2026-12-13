var e=`import { useMemo, useRef, useState } from 'react'
import { FileText, FolderOpen, SquarePen } from '@/components/icons/icons'

import { DataTable, DataTableMenu, type DataTableColumn } from '@/components/shared/collection/DataTable'
import { nextSort, type DataTableSelectMode, type DataTableSort } from '@/components/shared/collection/dataTableModel'
import { groups, menuItem } from '@/components/shared/menu/actions'
import { formatBytes } from '@/features/files/data/driveApi'
import { formatTsRelative } from '@/lib/format/time'
import type { DriveEntry } from '@/features/files/data/driveTypes'

import { FILES } from '../../lib/sampleData'

// Made-up edit times, in epoch seconds: the people-facing wording is \`formatTsRelative\` ("3 days ago"), one phrase everywhere.
const DAY = 86_400
const EDITED_AT = Math.floor(Date.now() / 1000)
const EDITED: Record<string, number> = { e1: EDITED_AT - 3 * DAY, e2: EDITED_AT - 2 * 3600, e3: EDITED_AT - 40 * DAY }

const COLUMNS: DataTableColumn<DriveEntry>[] = [
  { id: 'name', header: 'Name', primary: true, sortable: true, cell: (f) => f.name },
  { id: 'type', header: 'Type', width: '100px', hideBelow: 'lg', cell: (f) => f.ext.toUpperCase() },
  { id: 'modified', header: 'Last modified', width: '130px', cell: (f) => formatTsRelative(EDITED[f.id]) },
  { id: 'size', header: 'Size', width: '80px', sortable: true, cell: (f) => formatBytes(f.sizeBytes) },
  { id: 'owner', header: 'Owner', width: '120px', sortable: true, cell: (f) => f.ownerName, phone: false },
]

/**
 * \`DataTable\`: Drive's list as a typed, reusable table. Click a header to sort, click a row to select (cmd/ctrl to toggle,
 * shift to extend), double-click to open, and the ⋯ at the row's right end opens its actions. From the keyboard, Tab to a row, then
 * Space selects it, Shift+Space extends the range and Enter opens it; Space never opens, and the arrow keys walk the rows. With a
 * selection the table is a \`grid\` (\`aria-selected\` on rows, \`aria-multiselectable\`). Below 768px the secondary columns fold into one
 * muted line under the name. Controlled: the page owns the sort and the selection.
 */
export default function DataTableExample() {
  const [sort, setSort] = useState<DataTableSort | null>({ columnId: 'name', dir: 'asc' })
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())
  const [opened, setOpened] = useState<string | null>(null)
  const anchor = useRef<string | null>(null)

  const rows = useMemo(() => {
    if (!sort) return FILES
    const sign = sort.dir === 'asc' ? 1 : -1
    const key = (f: DriveEntry) => (sort.columnId === 'size' ? (f.sizeBytes) : sort.columnId === 'owner' ? f.ownerName : f.name)
    return [...FILES].sort((a, b) => (key(a) > key(b) ? sign : key(a) < key(b) ? -sign : 0))
  }, [sort])

  // The page owns the range arithmetic: \`range\` (shift-click, Shift+Space) selects from the last plain pick to this row.
  const select = (id: string, mode: DataTableSelectMode) => {
    const from = rows.findIndex((f) => f.id === anchor.current)
    const to = rows.findIndex((f) => f.id === id)
    if (mode !== 'range' || from < 0) anchor.current = id
    setSelected((cur) => {
      if (mode === 'replace') return new Set([id])
      if (mode === 'range' && from >= 0) return new Set(rows.slice(Math.min(from, to), Math.max(from, to) + 1).map((f) => f.id))
      const next = new Set(cur)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // The table stands on the module panel (\`bg-card\`): its header and actions column paint that colour, so it needs the panel behind it.
  return (
    <div className="flex w-full flex-col gap-3 rounded-module bg-card px-4 py-3">
      <DataTable
        label="Files"
        columns={COLUMNS}
        rows={rows}
        getRowId={(f) => f.id}
        getRowLabel={(f) => f.name}
        sort={sort}
        onSort={(id) => setSort((s) => nextSort(s, id))}
        selection={{
          selectedIds: selected,
          onSelect: select,
          onToggleAll: () => setSelected((cur) => (cur.size === rows.length ? new Set() : new Set(rows.map((f) => f.id)))),
        }}
        onRowOpen={(f) => setOpened(f.name)}
        leading={() => <FileText className="size-5 shrink-0 text-icon-muted" strokeWidth={1.5} aria-hidden />}
        rowActions={(f) => (
          // FIX(menu-system-d): owner, 2026-11-20 (menu system). Before: \`DataTableMenu\` with hand-written \`DropdownMenuItem\` children (the legacy path).
          // After: a \`MenuAction[]\` through \`actions\`, in the group order (Open | Rename in the "open and edit" group).
          <DataTableMenu
            label={\`More actions for \${f.name}\`}
            actions={groups([
              menuItem('open', 'Open', FolderOpen, () => setOpened(f.name)),
              menuItem('rename', 'Rename', SquarePen, () => undefined),
            ])}
          />
        )}
      />
      <span className="tabular-nums text-[11px] text-subtle-foreground">
        sort: {sort ? \`\${sort.columnId} \${sort.dir}\` : 'none'} · selected: {selected.size} · opened: {opened ?? 'none'}
      </span>
    </div>
  )
}
`;export{e as default};