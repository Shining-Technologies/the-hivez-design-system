var e=`import { Button } from '@/components/ui/button'

/** sm 24px, md 28px, lg 32px (what an omitted size draws). */
export default function Sizes() {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Button variant="secondary" size="sm">sm</Button>
      <Button variant="secondary" size="md">md</Button>
      <Button variant="secondary" size="lg">lg</Button>
    </div>
  )
}
`;export{e as default};