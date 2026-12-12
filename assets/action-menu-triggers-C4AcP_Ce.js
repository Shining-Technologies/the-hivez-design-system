var e=`import { useRef, useState } from 'react'
import { Download, FolderInput, SquarePen, Trash2 } from '@/components/icons/icons'

import { ActionMenuDropdown } from '@/components/shared/menu/ActionMenu'
import { groups, menuItem, type MenuAction } from '@/components/shared/menu/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

/**
 * Your own trigger, and what a menu does with focus. \`ActionMenuDropdown\` opens the same list from any \`Button\`. When a
 * chosen action moves focus itself (here, Rename puts the cursor in a field), \`onCloseAutoFocus\` calls \`e.preventDefault()\`
 * so Radix does not hand focus back to the trigger and take it away again. A role-blocked action stays in the list,
 * disabled, with a \`disabledReason\` under its label, so the menu explains itself. A disabled row takes no hover or tip.
 */
export default function ActionMenuTriggers() {
  const [name, setName] = useState('Q4 roadmap.pdf')
  const field = useRef<HTMLInputElement>(null)
  const [renaming, setRenaming] = useState(false)

  const actions: MenuAction[] = groups(
    [
      menuItem('download', 'Download', Download, () => undefined),
      menuItem('rename', 'Rename', SquarePen, () => setRenaming(true)),
    ],
    [{ ...menuItem('move', 'Move to…', FolderInput, () => undefined, true), disabledReason: 'The project manages this file.' }],
    [{ ...menuItem('trash', 'Move to trash', Trash2, () => undefined), danger: true }],
  )

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input aria-label="File name" ref={field} value={name} onChange={(e) => setName(e.target.value)} />
      <ActionMenuDropdown
        actions={actions}
        onCloseAutoFocus={(e) => {
          if (!renaming) return
          setRenaming(false)
          e.preventDefault()
          field.current?.focus()
          field.current?.select()
        }}
      >
        <Button variant="secondary" className="self-start">
          File actions
        </Button>
      </ActionMenuDropdown>
    </div>
  )
}
`;export{e as default};