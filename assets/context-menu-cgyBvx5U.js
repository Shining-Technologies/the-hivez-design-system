var e=`import { Copy, Maximize2, Trash2 } from '@/components/icons/icons'

import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from '@/components/ui/context-menu'

/** Right-click (or long-press) the surface. An item's own menu is the \`ActionMenu\` instead. */
export default function ContextMenuExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="flex h-32 w-72 max-w-full items-center justify-center rounded-card border border-dashed border-strong bg-card text-sm text-muted-foreground">
          Right-click here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuItem>
          <Copy aria-hidden /> Paste <ContextMenuShortcut>⌘V</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Maximize2 aria-hidden /> Zoom to fit
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Trash2 aria-hidden /> Clear canvas
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
`;export{e as default};