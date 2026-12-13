var e=`import { FolderOpen, SquarePen, Trash2 } from '@/components/icons/icons'

import { groups, menuItem } from '@/components/shared/menu/actions'
import { FileCard } from '@/features/files/surface/FileCard'
import { FolderCard } from '@/features/files/surface/FolderCard'
import { TILE_GRID } from '@/features/files/surface/tileGrid'

import { FILES, FOLDERS } from '../../lib/sampleData'

const MENU = groups(
  [menuItem('open', 'Open', FolderOpen, () => undefined), menuItem('rename', 'Rename', SquarePen, () => undefined)],
  [{ ...menuItem('trash', 'Move to trash', Trash2, () => undefined), danger: true }],
)

/**
 * The real Drive cards, fed made-up rows. Click to select; folders are drop targets. The files are
 * kinds with no poster, so no thumbnail is requested (a PDF or slide deck would ask the server for one).
 */
export default function DriveCards() {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-3">
        {FOLDERS.map((f) => (
          <FolderCard key={f.id} folder={f} actions={MENU} onOpen={() => undefined} onSelect={() => undefined} />
        ))}
      </div>
      <div className={TILE_GRID}>
        {FILES.map((f, i) => (
          <FileCard key={f.id} entry={f} selfId="u1" selected={i === 1} actions={MENU} onOpen={() => undefined} onSelect={() => undefined} />
        ))}
      </div>
    </div>
  )
}
`;export{e as default};