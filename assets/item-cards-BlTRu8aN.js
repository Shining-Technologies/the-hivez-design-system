var e=`import { FileText, FolderOpen, SquarePen, Trash2 } from '@/components/icons/icons'

import { ItemCard, ItemCardGrid, ItemCardMeta, ItemCardSkeleton } from '@/components/shared/collection/ItemCard'
import { groups, menuItem } from '@/components/shared/menu/actions'
import { Badge } from '@/components/ui/badge'

const nothing = () => undefined

const MENU = groups(
  [menuItem('open', 'Open', FolderOpen, nothing), menuItem('rename', 'Rename', SquarePen, nothing)],
  [{ ...menuItem('trash', 'Move to trash', Trash2, nothing), danger: true }],
)

/**
 * The one card of the card walls (Docs, Forms, Boards, Snaps): a 192px preview panel, a type badge at its top-left, the
 * \`⋯\` menu at its top-right (on hover, or always on touch), then the name and muted lines on the page. \`ItemCardSkeleton\`
 * is its loading shape.
 */
export default function ItemCards() {
  return (
    <ItemCardGrid className="w-full">
      {['Offsite plan', 'Release checklist'].map((title) => (
        <ItemCard
          key={title}
          title={title}
          previewShape="page"
          preview={<FileText className="size-10 text-icon-muted" aria-hidden />}
          corner={
            <Badge tone="neutral" size="sm">
              Document
            </Badge>
          }
          actions={MENU}
          meta={
            <ItemCardMeta>
              <span className="truncate">Edited 3 days ago</span>
            </ItemCardMeta>
          }
        />
      ))}
      <ItemCardSkeleton />
    </ItemCardGrid>
  )
}
`;export{e as default};