var e=`import { useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { FormDialog } from '@/components/ui/form-dialog'
import { FormField } from '@/components/ui/form-field'
import { notifySuccess } from '@/components/ui/notify'

/**
 * A small dialog opened from inside a document: \`overlayClassName\` swaps the default scrim for a light, unblurred veil so the
 * text behind stays readable. \`onCloseAutoFocus\` hands focus back to the editor instead of the button that opened the dialog.
 * \`onBusyCancel\` keeps Cancel (and Esc) live while the work runs: it aborts, and \`onSubmit\` then ends quietly instead of
 * throwing an "aborted" message into a dialog that is closing. Press Add image, then Cancel while it is working.
 */
export default function FormDialogLight() {
  const [open, setOpen] = useState(false)
  const [link, setLink] = useState('https://example.test/photo.jpg')
  const editor = useRef<HTMLDivElement>(null)
  const abort = useRef<AbortController | null>(null)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div
        ref={editor}
        tabIndex={0}
        className="rounded-card border border-hairline bg-card p-4 text-sm leading-6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        The offsite agenda is below. Add a photo of the venue so people know where to meet.
      </div>
      <Button variant="secondary" className="self-start" onClick={() => setOpen(true)}>
        Add image
      </Button>
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="Add an image"
        submitText="Add image"
        submitDisabled={link.trim() === ''}
        overlayClassName="bg-scrim/30! backdrop-blur-none!"
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          editor.current?.focus()
        }}
        onBusyCancel={() => abort.current?.abort()}
        onSubmit={async () => {
          const controller = new AbortController()
          abort.current = controller
          const finished = await new Promise<boolean>((resolve) => {
            const timer = setTimeout(() => resolve(true), 2000)
            controller.signal.addEventListener('abort', () => {
              clearTimeout(timer)
              resolve(false)
            })
          })
          if (finished) notifySuccess('Image added')
        }}
      >
        <FormField label="Image link" required value={link} onChange={setLink} />
      </FormDialog>
    </div>
  )
}
`;export{e as default};