var e=`import { useState } from 'react'
import {
  Download,
  FolderPlus,
  Info,
  Palette,
  SquarePen,
  Share2,
  Sparkles,
  Star,
  Trash2,
  Link2,
  Folder,
} from '@/components/icons/icons'

import { ActionContextMenu, ActionMenuButton, NameMenuPill } from '@/components/shared/menu/ActionMenu'
import { groups, menuItem, shareGroup, submenu, type MenuAction } from '@/components/shared/menu/actions'

/**
 * The menu system's grouping, Google Drive's item menu: create | open and edit | AI | Share ▸ Organise ▸ Folder
 * information ▸ | destructive last. One list is drawn by the ⋯ button, the right-click and the "Name ▾" pill. Open each,
 * then open Share and Organise for the submenus. \`showShortcuts\` draws each action's \`shortcut\` hint, right-aligned and
 * muted; set one only where the surface really binds that key (Drive leaves it off). Press the right arrow on a submenu row, or tap it, to open it.
 */
export default function ActionMenuExample() {
  const [last, setLast] = useState('nothing yet')
  const run = (what: string) => () => setLast(what)
  const actions: MenuAction[] = groups(
    [menuItem('new', 'New folder', FolderPlus, run('New folder'))],
    [menuItem('download', 'Download', Download, run('Download')), { ...menuItem('rename', 'Rename', SquarePen, run('Rename')), shortcut: 'F2' }],
    [menuItem('ask-ai', 'Ask AI', Sparkles, run('Ask AI'))],
    [
      ...shareGroup(menuItem('share', 'Share', Share2, run('Share')), menuItem('copy-link', 'Copy link', Link2, run('Copy link')), Share2),
      ...submenu('organize', 'Organise', Folder, [
        menuItem('move', 'Move to…', Folder, run('Move to')),
        menuItem('star', 'Add to favourites', Star, run('Add to favourites')),
        menuItem('colour', 'Change colour', Palette, run('Change colour')),
      ]),
      ...submenu('info', 'Folder information', Info, [menuItem('details', 'Details', Info, run('Details'))]),
    ],
    [{ ...menuItem('trash', 'Move to trash', Trash2, run('Move to trash')), danger: true, shortcut: 'Del' }],
  )
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-4">
        <NameMenuPill name="Marketing" actions={actions} showShortcuts />
        <ActionMenuButton actions={actions} label="More actions for Marketing" showShortcuts />
        <ActionContextMenu actions={actions} showShortcuts>
          <div className="rounded-control border border-dashed border-default px-4 py-3 text-sm text-muted-foreground">Right-click here</div>
        </ActionContextMenu>
      </div>
      <p className="text-xs text-muted-foreground">
        Last chosen: <span className="font-medium text-foreground">{last}</span>
      </p>
    </div>
  )
}
`;export{e as default};