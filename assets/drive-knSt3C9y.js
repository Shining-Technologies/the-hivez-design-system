var e=`import { useState, type ReactNode } from 'react'
import { FileText, Folder, FolderOpen, FolderPlus, Share2, SquarePen, Trash2, Upload } from '@/components/icons/icons'

import { DataTable, DataTableMenu, type DataTableColumn } from '@/components/shared/collection/DataTable'
import { QuickField } from '@/components/shared/collection/QuickField'
import { SortMenu } from '@/components/shared/collection/SortMenu'
import { PanelEmptyState } from '@/components/shared/feedback/EmptyState'
import { ModuleFilterDivider } from '@/components/shared/layout/module/ModuleFilterDivider'
import { ModulePage } from '@/components/shared/layout/module/ModulePage'
import { ModuleTitleRow } from '@/components/shared/layout/module/ModuleTitleRow'
import { ModuleClearButton, ModuleFilterRow, ModuleToolbar } from '@/components/shared/layout/module/ModuleToolbar'
import { MODULE_COLUMN, MODULE_SCROLL } from '@/components/shared/layout/module/moduleFrame'
import { useNoSidebar } from '@/components/shared/layout/module/useNoSidebar'
import { ModuleSidebar, ModuleViewDoors, type ModuleSidebarItem } from '@/components/shared/layout/sidebar/ModuleSidebar'
import { ModuleSidebarNewMenu } from '@/components/shared/layout/sidebar/ModuleSidebarNewMenu'
import { groups, menuItem } from '@/components/shared/menu/actions'
import { formatBytes } from '@/features/files/data/driveApi'
import { MODIFIED_FILTERS, TYPE_FILTERS } from '@/features/files/data/driveFilters'
import { DRIVE_VIEW_TITLE, type DriveView } from '@/features/files/data/driveRoutes'
import { DEFAULT_SORT, DRIVE_SORT_FIELDS, type DriveSort } from '@/features/files/data/driveSort'
import { RailClockIcon, RailHomeIcon, RailMyDriveIcon, RailPeopleIcon, RailRecordingIcon, RailStarIcon, RailTrashIcon } from '@/features/files/surface/driveGlyphs'
import { FileCard } from '@/features/files/surface/FileCard'
import { FolderCard } from '@/features/files/surface/FolderCard'
import { TILE_GRID } from '@/features/files/surface/tileGrid'
import { formatTsRelative } from '@/lib/format/time'

import { PageStage } from '../../lib/PageStage'
import { FILES, FOLDERS } from '../../lib/sampleData'

const nothing = () => undefined

const NEW_ITEMS = [
  { key: 'folder', label: 'New folder', icon: FolderPlus, onSelect: nothing },
  { key: 'upload', label: 'Upload files', icon: Upload, onSelect: nothing },
  { key: 'document', label: 'Document', icon: FileText, onSelect: nothing },
]

const PEOPLE_OPTIONS = [
  { key: 'any', label: 'People' },
  { key: 'me', label: 'Owned by me' },
]

const MENU = groups(
  [menuItem('open', 'Open', FolderOpen, nothing), menuItem('rename', 'Rename', SquarePen, nothing), menuItem('share', 'Share', Share2, nothing)],
  [{ ...menuItem('trash', 'Move to trash', Trash2, nothing), danger: true }],
)

/** One list holds folders and files, folders first, as Drive's does. A folder has no size. */
interface ListRow {
  id: string
  name: string
  folder: boolean
  type: string
  edited: string
  size: string
  owner: string
}

const edited = (iso: string) => formatTsRelative(Date.parse(iso) / 1000)

const LIST_ROWS: ListRow[] = [
  ...FOLDERS.map((f) => ({ id: f.id, name: f.name, folder: true, type: 'Folder', edited: edited(f.updatedAt), size: '—', owner: f.ownerName })),
  ...FILES.map((f) => ({ id: f.id, name: f.name, folder: false, type: f.ext.toUpperCase(), edited: edited(f.updatedAt), size: formatBytes(f.sizeBytes), owner: f.ownerName })),
]

const COLUMNS: DataTableColumn<ListRow>[] = [
  { id: 'name', header: 'Name', primary: true, sortable: true, cell: (f) => f.name },
  { id: 'type', header: 'Type', width: '100px', hideBelow: 'lg', cell: (f) => f.type },
  { id: 'modified', header: 'Last modified', width: '130px', cell: (f) => f.edited },
  { id: 'size', header: 'Size', width: '80px', cell: (f) => f.size },
  { id: 'owner', header: 'Owner', width: '120px', cell: (f) => f.owner, phone: false },
]

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex shrink-0 flex-col gap-3">
      <span className="text-base font-semibold text-foreground">{label}</span>
      {children}
    </section>
  )
}

function Listing({ layout }: { layout: 'grid' | 'list' }) {
  if (layout === 'list') {
    return (
      <DataTable
        label="Files"
        columns={COLUMNS}
        rows={LIST_ROWS}
        getRowId={(f) => f.id}
        getRowLabel={(f) => f.name}
        onRowOpen={nothing}
        leading={(f) => {
          const Glyph = f.folder ? Folder : FileText
          return <Glyph className="size-5 shrink-0 text-icon-muted" strokeWidth={1.5} aria-hidden />
        }}
        rowActions={(f) => <DataTableMenu label={\`More actions for \${f.name}\`} actions={MENU} />}
      />
    )
  }
  return (
    <>
      <Section label="Folders">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-3">
          {FOLDERS.map((f) => (
            <FolderCard key={f.id} folder={f} actions={MENU} onOpen={nothing} onSelect={nothing} />
          ))}
        </div>
      </Section>
      <Section label="Files">
        <div className={TILE_GRID}>
          {FILES.map((f) => (
            <FileCard key={f.id} entry={f} selfId="u1" actions={MENU} onOpen={nothing} onSelect={nothing} />
          ))}
        </div>
      </Section>
    </>
  )
}

/** A hand-drawn copy of Drive's storage card, which the sidebar does not export. */
function StorageFoot() {
  return (
    <div className="flex shrink-0 flex-col gap-2 rounded-lg border border-hairline bg-card p-3 text-xs">
      <div className="flex justify-between gap-2">
        <span className="font-semibold text-foreground">Storage</span>
        <span className="tabular-nums text-label-soft">23%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-surface-tint">
        <div className="h-full w-[23%] rounded-full bg-brand" />
      </div>
      <span className="truncate tabular-nums text-label-soft">2.3 GB of 10 GB used</span>
    </div>
  )
}

/** The whole frame: sidebar, title row, toolbar and the one scroller. Also used by the empty-view example, which starts in Trash. */
export function DriveFrame({ initialView = 'myDrive' }: { initialView?: DriveView }) {
  const [view, setView] = useState<DriveView>(initialView)
  const [layout, setLayout] = useState<'grid' | 'list'>('grid')
  const [type, setType] = useState<string>('any')
  const [people, setPeople] = useState('any')
  const [modified, setModified] = useState<string>('any')
  const [sort, setSort] = useState<DriveSort>(DEFAULT_SORT)
  // Below \`sm\` the sidebar is hidden: the toolbar takes over its views and its New menu.
  const noSidebar = useNoSidebar()

  const row = (key: DriveView, icon: ModuleSidebarItem['icon'], group: number, extra?: Partial<ModuleSidebarItem>): ModuleSidebarItem => ({
    key,
    label: DRIVE_VIEW_TITLE[key],
    icon,
    group,
    active: view === key,
    onSelect: () => setView(key),
    ...extra,
  })
  const items: ModuleSidebarItem[] = [
    row('home', RailHomeIcon, 0),
    row('myDrive', RailMyDriveIcon, 1),
    row('drives', RailPeopleIcon, 1),
    row('shared', Share2, 1),
    row('recent', RailClockIcon, 2),
    row('starred', RailStarIcon, 2),
    row('recordings', RailRecordingIcon, 3, { heading: 'Browse By' }),
    row('people', RailPeopleIcon, 3),
    row('trash', RailTrashIcon, 4),
  ]

  const trash = view === 'trash'
  const narrowed = type !== 'any' || people !== 'any' || modified !== 'any'
  const clear = () => {
    setType('any')
    setPeople('any')
    setModified('any')
  }
  const sortMenu = <SortMenu fields={DRIVE_SORT_FIELDS} value={sort} onChange={setSort} />

  return (
    <PageStage>
      <ModulePage className="min-h-0 flex-1">
        <ModuleSidebar
          width="page"
          title="Drive"
          module="files"
          navLabel="Drive views"
          items={items}
          action={<ModuleSidebarNewMenu items={NEW_ITEMS} label="New" />}
          foot={<StorageFoot />}
        />
        <div className={MODULE_COLUMN}>
          <ModuleTitleRow title={DRIVE_VIEW_TITLE[view]} layout={layout} onLayout={setLayout} layoutLabelSuffix=" view" />
          <ModuleToolbar
            underTitle="page"
            end={noSidebar ? <ModuleViewDoors label="Drive views" items={items} /> : undefined}
            trailing={noSidebar ? <ModuleSidebarNewMenu items={NEW_ITEMS} label="New" iconOnly /> : undefined}
          >
            {trash ? (
              sortMenu
            ) : (
              <ModuleFilterRow>
                <QuickField label="Type" value={type} options={TYPE_FILTERS} onChange={setType} />
                <QuickField label="People" value={people} options={PEOPLE_OPTIONS} onChange={setPeople} />
                <QuickField label="Modified" value={modified} options={MODIFIED_FILTERS} onChange={setModified} />
                {narrowed && <ModuleClearButton onClick={clear} />}
                <ModuleFilterDivider />
                {sortMenu}
              </ModuleFilterRow>
            )}
          </ModuleToolbar>
          <div className={MODULE_SCROLL}>
            {trash ? (
              <PanelEmptyState icon={Trash2} title="Trash is empty" body="Anything you delete lands here for 30 days, and you can restore it until then." />
            ) : view === 'myDrive' ? (
              <Listing layout={layout} />
            ) : (
              <PanelEmptyState icon={Folder} title="Only My Drive has sample files" body="Pick My Drive in the sidebar to see folders and files." />
            )}
          </div>
        </div>
      </ModulePage>
    </PageStage>
  )
}

export default function Drive() {
  return <DriveFrame />
}
`;export{e as default};