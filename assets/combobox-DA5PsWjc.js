var e=`import { useState } from 'react'

import { Combobox } from '@/components/ui/combobox'
import { MultiCombobox } from '@/components/ui/multi-combobox'

const ZONES = ['Adelaide', 'Brisbane', 'Darwin', 'Hobart', 'Melbourne', 'Perth', 'Sydney'].map((city) => ({ value: city, label: city }))

/** The searchable lists, in the same field box. */
export default function Comboboxes() {
  const [city, setCity] = useState('Sydney')
  const [cities, setCities] = useState(['Perth', 'Hobart'])
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Combobox options={ZONES} value={city} onValueChange={setCity} searchPlaceholder="Search cities…" aria-label="City" className="w-full" />
      <MultiCombobox options={ZONES} values={cities} onValuesChange={setCities} searchPlaceholder="Search cities…" aria-label="Cities" className="w-full" />
    </div>
  )
}
`;export{e as default};