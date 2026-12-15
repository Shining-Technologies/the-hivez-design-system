var e=`import { useState } from 'react'
import { Folder, FolderInput, Link2, Pencil, Share2, Trash2 } from '@/components/icons/icons'

import { ActionMenuDropdown } from '@/components/shared/menu/ActionMenu'
import { choice, groups, menuItem, shareGroup, type MenuAction } from '@/components/shared/menu/actions'
import { Button } from '@/components/ui/button'

const FOLDERS = ['My Drive', 'Marketing', 'Marketing / Campaigns', 'Finance', 'Finance / Invoices', 'Design']

/**
 * Open the menu and type: \`co\` leaves "Share › Copy link", Enter runs it, Escape clears the text first. "Move to" is a submenu
 * read when it opens (\`loadRows\`) with its filter line showing from the start (\`filterPlaceholder\`). \`F2\` and \`Del\` work in
 * the open menu, so their hints are drawn.
 */
export default function MenuFilterExample() {
  const [at, setAt] = useState('My Drive')
  const [last, setLast] = useState('nothing yet')
  const run = (what: string) => () => setLast(what)

  const loadFolders = async (): Promise<MenuAction[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return FOLDERS.map((name) => choice(menuItem(name, name, Folder, () => setAt(name)), name === at))
  }
  const actions: MenuAction[] = groups(
    [
      { ...menuItem('rename', 'Rename', Pencil, run('Rename')), shortcut: 'F2' },
      ...shareGroup(menuItem('share', 'Share', Share2, run('Share')), menuItem('copy-link', 'Copy link', Link2, run('Copy link')), Share2),
      { ...menuItem('move', 'Move to', FolderInput, run('Choose a folder')), loadRows: loadFolders, filterPlaceholder: 'Filter folders…' },
    ],
    [{ ...menuItem('trash', 'Move to trash', Trash2, run('Move to trash')), danger: true, shortcut: 'Del' }],
  )
  return (
    <div className="flex flex-col items-start gap-3">
      <ActionMenuDropdown actions={actions} align="start">
        <Button variant="secondary">Document actions</Button>
      </ActionMenuDropdown>
      <p className="text-xs text-muted-foreground">
        In <span className="font-medium text-foreground">{at}</span>. Last chosen: <span className="font-medium text-foreground">{last}</span>
      </p>
    </div>
  )
}
`;export{e as default};