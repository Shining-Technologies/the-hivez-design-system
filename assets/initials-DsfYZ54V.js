var e=`import { Face } from '@/components/shared/people/Face'
import { INITIALS_PX } from '@/components/shared/people/faceSizes'

const NAMES = ['Mia Thompson', 'Liam O’Connor', 'Chloe Nguyen', 'Jack Wilson', 'Priya Singh', 'Madonna', '']

/** Initials sit on a colour derived from the name, the same in every module. The font follows the token; an empty name draws a question mark. */
export default function Initials() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {NAMES.map((name) => (
          <Face key={name || 'empty'} name={name} size="lg" />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {(Object.keys(INITIALS_PX) as (keyof typeof INITIALS_PX)[]).map((size) => (
          <span key={size} className="inline-flex items-center gap-2 text-meta text-muted-foreground tabular-nums">
            <Face name="Mia Thompson" size={size} />
            {INITIALS_PX[size]}px
          </span>
        ))}
      </div>
    </div>
  )
}
`;export{e as default};