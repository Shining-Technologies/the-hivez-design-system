var e=`import { useState } from 'react'

import { SegmentedControl } from '@/components/ui/segmented-control'

/** A value or mode on the same content: a radiogroup, one Tab stop, arrows select. 2 to 5 short options; \`count\` is plain muted text. */
export default function SegmentedControlText() {
  const [when, setWhen] = useState('day')
  const [scope, setScope] = useState('all')
  return (
    <div className="flex flex-col items-start gap-4">
      <SegmentedControl
        label="Time of day"
        value={when}
        onChange={setWhen}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'night', label: 'Night' },
        ]}
      />
      <SegmentedControl
        label="Scope"
        value={scope}
        onChange={setScope}
        options={[
          { value: 'all', label: 'All', count: 22 },
          { value: 'mine', label: 'Mine', count: 15 },
          { value: 'starred', label: 'Starred', count: 3 },
          { value: 'archived', label: 'Archived', disabled: true },
        ]}
      />
      <SegmentedControl
        fullWidth
        label="Full width"
        value={when}
        onChange={setWhen}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'night', label: 'Night' },
        ]}
        className="w-full max-w-sm"
      />
    </div>
  )
}
`;export{e as default};