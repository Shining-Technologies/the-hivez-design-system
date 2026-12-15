var e=`import { Star } from '@/components/icons/icons'

/** size-3 for a small mark, size-4 (16px) for every control's icon, size-6 and up for artwork such as a module icon. */
export default function Sizes() {
  return (
    <div className="flex items-end gap-6">
      {(['size-3', 'size-4', 'size-6', 'size-8'] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-1.5">
          <Star className={s} aria-hidden />
          <span className="tabular-nums text-[11px] text-subtle-foreground">{s}</span>
        </div>
      ))}
    </div>
  )
}
`;export{e as default};