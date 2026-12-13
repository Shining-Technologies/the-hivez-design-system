var e=`import { DataTable, type DataTableColumn } from '@/components/shared/collection/DataTable'
import type { DriveEntry } from '@/features/files/data/driveTypes'

import { FILES } from '../../lib/sampleData'

const COLUMNS: DataTableColumn<DriveEntry>[] = [
  { id: 'name', header: 'Name', primary: true, cell: (f) => f.name },
  { id: 'owner', header: 'Owner', width: '160px', cell: (f) => f.ownerName },
  { id: 'type', header: 'Type', width: '90px', cell: (f) => f.ext.toUpperCase() },
  { id: 'modified', header: 'Modified', width: '110px', cell: () => 'Just now' },
]

/**
 * The Columns menu: the button at the header's right end opens a popover with one switch per column. The name column is on and disabled;
 * the rest hide at once and are remembered in this browser (\`hivez:table-columns:design-site:files\`).
 */
export default function DataTableColumnsExample() {
  return (
    <div className="w-full rounded-module bg-card px-4 py-3">
      <DataTable
        label="Files"
        columns={COLUMNS}
        rows={FILES}
        getRowId={(f) => f.id}
        getRowLabel={(f) => f.name}
        columnsMenu={{ storageKey: 'design-site:files' }}
      />
    </div>
  )
}
`;export{e as default};