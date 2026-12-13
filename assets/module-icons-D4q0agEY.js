var e=`import { moduleIconColor } from '@/components/shared/layout/module/moduleIconColors'
import { MODULE_ICON } from '@/components/shared/layout/module/moduleIcons'
import { cn } from '@/lib/utils'

/** MODULE_ICON: the same glyph on the rail and in the module's sidebar header, each in its module's colour (moduleIconColor). */
export default function ModuleIcons() {
  return (
    <ul className="flex w-full flex-wrap gap-6 rounded-card border border-hairline bg-card p-4">
      {Object.entries(MODULE_ICON).map(([key, Icon]) => (
        <li key={key} className="flex flex-col items-center gap-2">
          <Icon className={cn('size-6', moduleIconColor(key) || 'text-muted-foreground')} aria-hidden />
          <span className="tabular-nums text-[11px] text-subtle-foreground">{key}</span>
        </li>
      ))}
    </ul>
  )
}
`;export{e as default};