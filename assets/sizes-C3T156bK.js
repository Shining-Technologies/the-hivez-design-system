var e=`import { Star } from '@/components/icons/icons'

/** size-3 (sm buttons), size-3.5 (md buttons), size-4 (lg and icon buttons), size-5 and size-6 (module sidebar titles). */
export default function Sizes() {
  return (
    <div className="flex items-end gap-6">
      {(['size-3', 'size-3.5', 'size-4', 'size-5', 'size-6'] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-1.5">
          <Star className={s} aria-hidden />
          <span className="tabular-nums text-[11px] text-subtle-foreground">{s}</span>
        </div>
      ))}
    </div>
  )
}
`;export{e as default};