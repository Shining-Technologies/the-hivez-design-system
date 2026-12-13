var e=`import { useState } from 'react'
import { ClipboardList, FileText, LayoutTemplate, SquarePen, Trash2 } from '@/components/icons/icons'

import { DataTable, type DataTableColumn } from '@/components/shared/collection/DataTable'
import { ItemCard, ItemCardGrid, ItemCardMeta } from '@/components/shared/collection/ItemCard'
import { ListSearchField } from '@/components/shared/collection/ListSearchField'
import { NoMatchActions } from '@/components/shared/collection/NoMatchActions'
import { QuickField } from '@/components/shared/collection/QuickField'
import { SortMenu } from '@/components/shared/collection/SortMenu'
import type { SortValue } from '@/components/shared/collection/sortVocabulary'
import { EmptyState } from '@/components/shared/feedback/EmptyState'
import { ModuleFilterDivider } from '@/components/shared/layout/module/ModuleFilterDivider'
import { ModulePage } from '@/components/shared/layout/module/ModulePage'
import { ModuleTitleRow } from '@/components/shared/layout/module/ModuleTitleRow'
import { ModuleClearButton, ModuleFilterRow, ModuleToolbar } from '@/components/shared/layout/module/ModuleToolbar'
import { MODULE_COLUMN, MODULE_SCROLL } from '@/components/shared/layout/module/moduleFrame'
import { useNoSidebar } from '@/components/shared/layout/module/useNoSidebar'
import { ModuleSidebar, ModuleViewDoors, type ModuleSidebarItem } from '@/components/shared/layout/sidebar/ModuleSidebar'
import { ModuleSidebarNewMenu } from '@/components/shared/layout/sidebar/ModuleSidebarNewMenu'
import { groups, menuItem } from '@/components/shared/menu/actions'
import { Badge } from '@/components/ui/badge'
import { OWNER_OPTIONS, SORT_FIELDS, STATUS_OPTIONS } from '@/features/forms/model/listState'
import { FORMS_VIEW_INFO } from '@/features/forms/model/views'

import { PageStage } from '../../lib/PageStage'

const nothing = () => undefined

const NEW_ITEMS = [
  { key: 'blank', label: 'Blank form', icon: FileText, onSelect: nothing },
  { key: 'template', label: 'From a template…', icon: LayoutTemplate, onSelect: nothing },
]

const MENU = groups(
  [menuItem('edit', 'Rename', SquarePen, nothing)],
  [{ ...menuItem('trash', 'Move to trash', Trash2, nothing), danger: true }],
)

interface SampleForm {
  id: string
  title: string
  open: boolean
  responses: number
  edited: string
  /** Minutes since the last edit, for the sort. */
  age: number
  mine: boolean
}

const FORMS: SampleForm[] = [
  { id: 'f1', title: 'Team offsite RSVP', open: true, responses: 18, edited: '2 hours ago', age: 120, mine: true },
  { id: 'f2', title: 'Customer feedback', open: true, responses: 52, edited: '3 days ago', age: 4320, mine: false },
  { id: 'f3', title: 'Equipment request', open: false, responses: 7, edited: '12 days ago', age: 17280, mine: true },
  { id: 'f4', title: 'Onboarding checklist', open: true, responses: 4, edited: 'about 1 month ago', age: 43200, mine: false },
]

const statusBadge = (f: SampleForm) => (
  <Badge tone={f.open ? 'success' : 'neutral'} size="sm">
    {f.open ? 'Open' : 'Closed'}
  </Badge>
)

const COLUMNS: DataTableColumn<SampleForm>[] = [
  { id: 'name', header: 'Name', primary: true, cell: (f) => f.title },
  { id: 'status', header: 'Status', width: '100px', cell: statusBadge },
  { id: 'responses', header: 'Responses', width: '100px', align: 'right', cell: (f) => f.responses },
  { id: 'modified', header: 'Last modified', width: '150px', cell: (f) => f.edited },
]

/**
 * A card-wall module page (Forms here; Docs, Boards and Snaps are built the same way): the item cards, and the toolbar's
 * \`search\` slot holding the \`ListSearchField\`. The chips and the search are independent, and the no-match state offers
 * each way out.
 */
export default function Forms() {
  const [view, setView] = useState('recent')
  const [layout, setLayout] = useState<'grid' | 'list'>('grid')
  const [status, setStatus] = useState<string>('any')
  const [owner, setOwner] = useState<string>('any')
  const [sort, setSort] = useState<SortValue>({ key: 'updated', dir: 'desc' })
  const [q, setQ] = useState('')
  // Below \`sm\` the sidebar is hidden: the toolbar takes over its views and its New menu.
  const noSidebar = useNoSidebar()

  const items: ModuleSidebarItem[] = FORMS_VIEW_INFO.map((v) => ({
    key: v.key,
    label: v.label,
    icon: v.icon,
    group: v.group,
    active: view === v.key,
    onSelect: () => setView(v.key),
  }))
  const narrowed = status !== 'any' || owner !== 'any'
  const clear = () => {
    setStatus('any')
    setOwner('any')
  }
  // The app asks the server for this; the demo does it here. "Created" has no date of its own and follows the edit time.
  const rank = (f: SampleForm) => (sort.key === 'name' ? f.title.toLowerCase() : sort.key === 'responses' ? f.responses : -f.age)
  const sign = sort.dir === 'asc' ? 1 : -1
  const shown = FORMS.filter(
    (f) =>
      f.title.toLowerCase().includes(q.toLowerCase()) &&
      (status === 'any' || f.open === (status === 'open')) &&
      (owner === 'any' || f.mine === (owner === 'me')),
  ).sort((a, b) => (rank(a) > rank(b) ? sign : rank(a) < rank(b) ? -sign : 0))

  return (
    <PageStage>
      <ModulePage className="min-h-0 flex-1">
        <ModuleSidebar
          width="page"
          title="Forms"
          module="forms"
          navLabel="Forms views"
          items={items}
          action={<ModuleSidebarNewMenu items={NEW_ITEMS} label="New form" />}
        />
        <div className={MODULE_COLUMN}>
          <ModuleTitleRow title={items.find((i) => i.active)?.label ?? 'Recent'} layout={layout} onLayout={setLayout} />
          <ModuleToolbar
            underTitle="page"
            search={<ListSearchField value={q} onCommit={setQ} placeholder="Search forms" />}
            end={noSidebar ? <ModuleViewDoors label="Forms views" items={items} /> : undefined}
            trailing={noSidebar ? <ModuleSidebarNewMenu items={NEW_ITEMS} label="New form" iconOnly /> : undefined}
          >
            <ModuleFilterRow>
              <QuickField label="Status" value={status} options={STATUS_OPTIONS} onChange={setStatus} />
              <QuickField label="Owner" value={owner} options={OWNER_OPTIONS} onChange={setOwner} />
              <ModuleFilterDivider />
              <SortMenu fields={SORT_FIELDS} value={sort} onChange={setSort} />
              {narrowed && <ModuleClearButton onClick={clear} />}
            </ModuleFilterRow>
          </ModuleToolbar>
          <div className={MODULE_SCROLL}>
            {shown.length === 0 ? (
              <EmptyState
                icon={<ClipboardList aria-hidden />}
                title="No forms match"
                primary={<NoMatchActions onClearSearch={q ? () => setQ('') : undefined} onClearFilters={narrowed ? clear : undefined} />}
              />
            ) : layout === 'grid' ? (
              <ItemCardGrid>
                {shown.map((f) => (
                  <ItemCard
                    key={f.id}
                    title={f.title}
                    titleLines={2}
                    preview={<ClipboardList className="size-10 text-icon-muted" aria-hidden />}
                    actions={MENU}
                    meta={
                      <>
                        <ItemCardMeta>
                          {statusBadge(f)}
                          <span className="truncate tabular-nums">{f.responses} responses</span>
                        </ItemCardMeta>
                        <ItemCardMeta>
                          <span className="truncate">{f.edited}</span>
                        </ItemCardMeta>
                      </>
                    }
                  />
                ))}
              </ItemCardGrid>
            ) : (
              <DataTable label="Forms" columns={COLUMNS} rows={shown} getRowId={(f) => f.id} getRowLabel={(f) => f.title} onRowOpen={nothing} />
            )}
          </div>
        </div>
      </ModulePage>
    </PageStage>
  )
}
`;export{e as default};