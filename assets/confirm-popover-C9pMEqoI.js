var e=`import { useState } from 'react'
import { Check, X } from '@/components/icons/icons'

import { Button } from '@/components/ui/button'
import { ConfirmPopover } from '@/components/ui/confirm-popover'

/**
 * The quick one-click confirm: it opens right below the control, with Cancel and one action. Use it to mark something done
 * or to remove a chip or an attachment; \`destructive\` makes the action red. Use \`ConfirmDialog\` when it needs more room.
 */
export default function ConfirmPopovers() {
  const [done, setDone] = useState(false)
  const [attached, setAttached] = useState(true)
  return (
    <div className="flex flex-wrap items-center gap-4">
      {done ? (
        <Button variant="ghost" onClick={() => setDone(false)}>
          Done. Reopen
        </Button>
      ) : (
        <ConfirmPopover title="Mark this task done?" confirmText="Mark done" onConfirm={() => setDone(true)}>
          <Button variant="secondary">
            <Check aria-hidden />
            Mark done
          </Button>
        </ConfirmPopover>
      )}
      {attached ? (
        <span className="inline-flex items-center gap-1 rounded-chip border border-hairline bg-card py-0.5 pr-0.5 pl-2 text-xs text-foreground">
          brief.pdf
          <ConfirmPopover title="Remove brief.pdf?" description="It stays in Drive." confirmText="Remove" destructive onConfirm={() => setAttached(false)}>
            <Button variant="ghost" size="icon-sm" aria-label="Remove brief.pdf">
              <X aria-hidden />
            </Button>
          </ConfirmPopover>
        </span>
      ) : (
        <Button variant="link" onClick={() => setAttached(true)}>
          Attach it again
        </Button>
      )}
    </div>
  )
}
`;export{e as default};