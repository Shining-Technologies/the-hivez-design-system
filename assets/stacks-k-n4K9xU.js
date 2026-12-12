var e=`import { FaceStack } from '@/components/shared/people/Face'
import { FACE_SIZES, stackOverlapPx } from '@/components/shared/people/faceSizes'

const PEOPLE = [
  { name: 'Mia Thompson' },
  { name: 'Liam O’Connor' },
  { name: 'Chloe Nguyen' },
  { name: 'Jack Wilson' },
  { name: 'Priya Singh' },
]

/** A stack overlaps by round(size / 4) with a 2px card-coloured gap, shows three faces by default, and counts the rest in a +N disc of the same size. */
export default function Stacks() {
  return (
    <div className="flex flex-col gap-4">
      {FACE_SIZES.map((size) => (
        <div key={size} className="flex items-center gap-4">
          <span className="w-24 text-meta text-muted-foreground tabular-nums">
            {size} · overlap {stackOverlapPx(size)}px
          </span>
          <FaceStack people={PEOPLE} size={size} titled />
        </div>
      ))}
      <div className="flex items-center gap-4">
        <span className="w-24 text-meta text-muted-foreground">max 2</span>
        <FaceStack people={PEOPLE} size="md" max={2} titled />
      </div>
    </div>
  )
}
`;export{e as default};