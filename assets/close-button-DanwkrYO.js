var e=`import { CloseButton } from '@/components/ui/close-button'

/** The one X. \`dialog\` is the corner of a dialog, \`window\` sits among a window's header icon buttons. */
export default function CloseButtons() {
  return (
    <div className="flex items-center gap-6 text-caption text-muted-foreground">
      <span className="inline-flex items-center gap-2">
        dialog <CloseButton />
      </span>
      <span className="inline-flex items-center gap-2">
        window <CloseButton tone="window" />
      </span>
    </div>
  )
}
`;export{e as default};