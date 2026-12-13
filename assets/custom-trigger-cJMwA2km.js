var e=`import { useState } from 'react'

import { EntityPicker, type PickerOption } from '@/components/shared/inputs/EntityPicker'
import { Button } from '@/components/ui/button'

const OPTIONS: PickerOption[] = [
  { id: 'urgent', label: 'Urgent' },
  { id: 'high', label: 'High' },
  { id: 'medium', label: 'Medium' },
  { id: 'low', label: 'Low' },
  { id: 'none', label: 'No priority', sublabel: 'Not available for this item', disabled: true },
]

/** A \`Button\` as the trigger, numbered rows, and one row that cannot be picked. */
export default function CustomTrigger() {
  const [value, setValue] = useState<string[]>(['medium'])
  const chosen = OPTIONS.find((o) => o.id === value[0])
  return (
    <EntityPicker
      options={OPTIONS}
      value={value}
      onChange={setValue}
      numberKeys
      aria-label="Priority"
      searchPlaceholder="Set priority…"
      contentClassName="w-64"
      tip="Set priority"
      trigger={
        <Button variant="secondary" size="sm">
          {chosen?.label ?? 'Priority'}
        </Button>
      }
    />
  )
}
`;export{e as default};