var e=`import { useState } from 'react'

import { SegmentedControl } from '@/components/ui/segmented-control'

/** \`phone="menu"\`: below sm (640px) the track becomes the shared filter menu reading the chosen option. Narrow the window to see it. */
export default function PhoneMenu() {
  const [view, setView] = useState('week')
  return (
    <SegmentedControl
      label="Calendar view"
      phone="menu"
      value={view}
      onChange={setView}
      options={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
        { value: 'schedule', label: 'Schedule' },
      ]}
    />
  )
}
`;export{e as default};