var e=`import { Face } from '@/components/shared/people/Face'
import { FACE_PX, FACE_SIZES } from '@/components/shared/people/faceSizes'

/** The six tokens, each with its diameter. A table row is \`md\`, a dense list row \`sm\`, a card header \`lg\`, a profile hero \`2xl\`. */
export default function Sizes() {
  return (
    <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
      {FACE_SIZES.map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Face name="Mia Thompson" size={size} />
          <span className="text-meta text-muted-foreground tabular-nums">
            {size} · {FACE_PX[size]}px
          </span>
        </div>
      ))}
    </div>
  )
}
`;export{e as default};