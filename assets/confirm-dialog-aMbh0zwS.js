var e=`import { useState } from 'react'
import { Trash2 } from '@/components/icons/icons'

import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { notifyInfo } from '@/components/ui/notify'

type Which = 'plain' | 'leaving' | 'danger' | 'attention' | 'notice' | 'choice' | 'consent' | null

/**
 * One panel, four tones. The tone sets the icon tile and the action button, nothing else:
 * \`plain\` (nothing is lost), \`leaving\` (a neutral tile; you can come back), \`danger\` (a danger tile and a
 * destructive button) and \`attention\` (the app says something is wrong). The glyph comes from the first word
 * of the button label. A notice (\`hideCancel\`) shows one secondary button; a choice (\`alternative\`) adds a
 * second way forward and steps Cancel aside. The title is the question with the thing's name; the button repeats the verb.
 *
 * Wording: no long dashes; a title that is the question; buttons of one to three words (never "OK", "Yes" or "Confirm");
 * "This can’t be undone." (curly apostrophe) is the one phrase for the irreversible. A consent prompt takes
 * \`initialFocus="cancel"\` (a stray Enter as it appears must not run the action) and \`onPointerDownOutside\` (a click on
 * the backdrop is not an answer).
 */
export default function ConfirmDialogs() {
  const [which, setWhich] = useState<Which>(null)
  const close = (open: boolean) => !open && setWhich(null)
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={() => setWhich('plain')}>
          Plain
        </Button>
        <Button variant="secondary" onClick={() => setWhich('leaving')}>
          Leaving
        </Button>
        <Button variant="destructive" onClick={() => setWhich('danger')}>
          <Trash2 aria-hidden />
          Danger
        </Button>
        <Button variant="secondary" onClick={() => setWhich('attention')}>
          Attention
        </Button>
        <Button variant="secondary" onClick={() => setWhich('notice')}>
          Notice
        </Button>
        <Button variant="secondary" onClick={() => setWhich('choice')}>
          Choice
        </Button>
        <Button variant="secondary" onClick={() => setWhich('consent')}>
          Consent
        </Button>
      </div>
      <ConfirmDialog
        open={which === 'plain'}
        onOpenChange={close}
        title="Rename Design review to Sprint review?"
        description="Everyone in the room sees the new name."
        confirmText="Rename room"
        onConfirm={() => notifyInfo('Room renamed')}
      />
      <ConfirmDialog
        open={which === 'leaving'}
        onOpenChange={close}
        tone="leaving"
        title="Leave 2nd floor?"
        description="You can come back to your seat from the floor list."
        confirmText="Leave floor"
        onConfirm={() => undefined}
      />
      <ConfirmDialog
        open={which === 'danger'}
        onOpenChange={close}
        tone="danger"
        title="Delete Roadmap board?"
        description="Its 24 cards go too. This can’t be undone."
        confirmText="Delete board"
        onConfirm={() => notifyInfo('Board deleted')}
      />
      <ConfirmDialog
        open={which === 'attention'}
        onOpenChange={close}
        tone="attention"
        title="Reconnect to the meeting?"
        description="The connection dropped, so nobody can hear you right now."
        confirmText="Reconnect"
        onConfirm={() => undefined}
      />
      <ConfirmDialog
        open={which === 'notice'}
        onOpenChange={close}
        hideCancel
        tone="attention"
        title="This link has expired"
        description="Ask the host for a new invite."
        confirmText="Got it"
        onConfirm={() => undefined}
      />
      <ConfirmDialog
        open={which === 'choice'}
        onOpenChange={close}
        tone="danger"
        title="Delete Roadmap board?"
        description="Its 24 cards go too. This can’t be undone."
        confirmText="Delete board"
        alternative={{ label: 'Move cards first', onSelect: () => notifyInfo('Pick a board to move the cards to') }}
        onConfirm={() => notifyInfo('Board deleted')}
      />
      <ConfirmDialog
        open={which === 'consent'}
        onOpenChange={close}
        title="Start recording this meeting?"
        description="Everyone in the room is told it’s being recorded."
        confirmText="Start recording"
        cancelText="Not now"
        initialFocus="cancel"
        onPointerDownOutside={(e) => e.preventDefault()}
        onConfirm={() => notifyInfo('Recording started')}
      />
    </>
  )
}
`;export{e as default};