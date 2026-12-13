var e=`import { DataTable, type DataTableColumn } from '@/components/shared/collection/DataTable'
import { EmptyState } from '@/components/shared/feedback/EmptyState'
import type { DriveEntry } from '@/features/files/data/driveTypes'

const COLUMNS: DataTableColumn<DriveEntry>[] = [
  { id: 'name', header: 'Name', primary: true, cell: (f) => f.name },
  { id: 'owner', header: 'Owner', width: '160px', cell: (f) => f.ownerName },
  { id: 'modified', header: 'Modified', width: '110px', cell: () => 'Just now' },
]

/** Loading draws skeleton rows with the columns' own widths (so the list does not jump when the rows land); empty draws whatever you hand it under the header. */
export default function DataTableStates() {
  return (
    <div className="flex w-full flex-col gap-4 rounded-module bg-card px-4 py-3">
      <DataTable label="Loading" columns={COLUMNS} rows={[]} loading loadingRows={3} getRowId={(f) => f.id} />
      <DataTable
        label="Empty"
        columns={COLUMNS}
        rows={[]}
        getRowId={(f) => f.id}
        empty={<EmptyState size="sm" title="No files here yet" body="Drop files to upload them." />}
      />
    </div>
  )
}
`;export{e as default};