var e=`import { MODULE_BODY_PAGE, MODULE_BODY_WINDOW, MODULE_CARD, MODULE_FRAME, MODULE_SIDEBAR_PAGE, MODULE_SIDEBAR_WINDOW } from '@/components/shared/layout/module/moduleFrame'

/** The module page's paddings are constants in components/shared/layout/module/moduleFrame.ts; a module never writes its own. */
export default function ModuleFrameSpacing() {
  return (
    <div className="flex w-full flex-col gap-1.5 rounded-card border border-hairline bg-card p-4">
      {(
        [
          ['MODULE_FRAME', MODULE_FRAME, "the outer frame: 6px on its own, none inside the shell's page gutter, edge to edge on a phone"],
          ['MODULE_CARD', MODULE_CARD, 'the card: 12px corners and a hairline, flush on a phone'],
          ['MODULE_BODY_PAGE', MODULE_BODY_PAGE, 'the content column on a page'],
          ['MODULE_BODY_WINDOW', MODULE_BODY_WINDOW, 'the content column in a window'],
          ['MODULE_SIDEBAR_PAGE', MODULE_SIDEBAR_PAGE, 'the sidebar on a page: 240px'],
          ['MODULE_SIDEBAR_WINDOW', MODULE_SIDEBAR_WINDOW, 'the sidebar in a window: 224px'],
        ] as const
      ).map(([name, value, use]) => (
        <div key={name} className="grid grid-cols-[13rem_1fr] gap-3 max-sm:grid-cols-1">
          <code className="text-xs font-semibold">{name}</code>
          <span className="min-w-0 break-words text-xs text-muted-foreground">
            <span className="tabular-nums text-subtle-foreground">{value}</span> · {use}
          </span>
        </div>
      ))}
    </div>
  )
}
`;export{e as default};