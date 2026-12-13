var e=`import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useState } from 'react'

/** Segmented tracks are 32 / 36 / 40 (24 / 28 / 32 cells); underline rows 32 / 36, the 36 growing to 44 on a phone. Below md every track grows to 40. */
export default function Sizes() {
  const [v, setV] = useState('week')
  const options = [
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]
  return (
    <div className="flex flex-col items-start gap-5">
      <SegmentedControl label="Small" size="sm" value={v} onChange={setV} options={options} />
      <SegmentedControl label="Medium" size="md" value={v} onChange={setV} options={options} />
      <SegmentedControl label="Large" size="lg" value={v} onChange={setV} options={options} />
      <Tabs defaultValue="a" variant="underline" size="sm" className="w-full">
        <TabsList aria-label="Underline small">
          <TabsTrigger value="a">Board</TabsTrigger>
          <TabsTrigger value="b">List</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="a" variant="underline" size="md" className="w-full">
        <TabsList aria-label="Underline medium">
          <TabsTrigger value="a">Board</TabsTrigger>
          <TabsTrigger value="b">List</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="a" variant="pills" size="sm">
        <TabsList aria-label="Pills small">
          <TabsTrigger value="a">All</TabsTrigger>
          <TabsTrigger value="b">Unread</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="a" variant="pills" size="md">
        <TabsList aria-label="Pills medium">
          <TabsTrigger value="a">All</TabsTrigger>
          <TabsTrigger value="b">Unread</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
`;export{e as default};