var e=`import { useState } from 'react'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const CHOICES = [
  { value: 'team', label: 'My team' },
  { value: 'org', label: 'Everyone in the organisation' },
  { value: 'link', label: 'Anyone with the link', disabled: true },
]

/** One of several. The group is named; each item sits inside its own label. */
export default function Radios() {
  const [value, setValue] = useState('team')
  return (
    <RadioGroup value={value} onValueChange={setValue} aria-label="Who can open this" className="gap-3">
      {CHOICES.map((c) => (
        <label key={c.value} className="flex items-center gap-3 text-body">
          <RadioGroupItem value={c.value} disabled={c.disabled} />
          {c.label}
        </label>
      ))}
    </RadioGroup>
  )
}
`;export{e as default};