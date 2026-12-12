var e=`import { Face } from '@/components/shared/people/Face'
import { FACE_SIZES, STATUS_DOT_PX } from '@/components/shared/people/faceSizes'
import type { PeopleStatus } from '@/features/people/status/types'

const ACTIVE: PeopleStatus = { key: 'active', until: null, dot: 'green' }
const FOCUS: PeopleStatus = { key: 'focus', until: null, dot: 'red' }

/** The status dot is a function of the size: 7, 8, 10, 10 and 12 px from \`sm\` up, and none at \`xs\` (a dot that small is noise). */
export default function Status() {
  return (
    <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
      {FACE_SIZES.map((size, i) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Face name="Priya Singh" size={size} status={i % 2 === 0 ? ACTIVE : FOCUS} />
          <span className="text-meta text-muted-foreground tabular-nums">
            {size} · {STATUS_DOT_PX[size] === 0 ? 'no dot' : \`\${STATUS_DOT_PX[size]}px\`}
          </span>
        </div>
      ))}
    </div>
  )
}
`;export{e as default};