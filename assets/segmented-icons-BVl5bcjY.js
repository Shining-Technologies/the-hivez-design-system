var e=`import { useState } from 'react'
import { LayoutGrid, List, Monitor, Moon, Sun } from '@/components/icons/icons'

import { SegmentedControl } from '@/components/ui/segmented-control'

/** An icon-only cell names itself with sr-only text (add a \`tip\` when the glyph is not obvious). Stacked icons suit a few big choices, like the colour mode. */
export default function SegmentedIcons() {
  const [layout, setLayout] = useState('list')
  const [mode, setMode] = useState('system')
  return (
    <div className="flex flex-col items-start gap-5">
      <SegmentedControl
        label="Layout"
        value={layout}
        onChange={setLayout}
        options={[
          { value: 'list', label: 'List', icon: List, iconOnly: true, tip: 'List view' },
          { value: 'grid', label: 'Grid', icon: LayoutGrid, iconOnly: true, tip: 'Grid view' },
        ]}
      />
      <SegmentedControl
        label="Mode"
        size="lg"
        stacked
        value={mode}
        onChange={setMode}
        options={[
          { value: 'light', label: 'Light', icon: Sun },
          { value: 'dark', label: 'Dark', icon: Moon },
          { value: 'system', label: 'System', icon: Monitor },
        ]}
      />
    </div>
  )
}
`;export{e as default};