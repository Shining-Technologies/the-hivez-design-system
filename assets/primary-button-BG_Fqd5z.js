var e=`import { Plus } from '@/components/icons/icons'

import { PrimaryButton } from '@/components/shared/collection/PrimaryButton'

/** \`PrimaryButton\` is \`<Button variant="primary">\` for the collection homes: md by default, lg for empty-state calls to action, \`header\` for a collection header (lg, and an icon square on a phone). */
export default function PrimaryButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <PrimaryButton>
        <Plus aria-hidden />
        New board
      </PrimaryButton>
      <PrimaryButton size="lg">
        <Plus aria-hidden />
        New board
      </PrimaryButton>
      <PrimaryButton header aria-label="New board">
        <Plus aria-hidden />
        <span className="max-md:sr-only">New board</span>
      </PrimaryButton>
    </div>
  )
}
`;export{e as default};