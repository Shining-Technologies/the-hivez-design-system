var e=`import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

const NAMES = ['Overview', 'Work', 'Plan', 'Reports', 'Docs', 'Releases', 'Roadmap', 'Settings']

/** A strip never wraps on a phone: it scrolls sideways, fades at the edges that have more, and keeps the selected tab in view. No More menu. */
export default function Overflow() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="Reports" variant="underline">
        <TabsList aria-label="Underline strip">
          {NAMES.map((n) => (
            <TabsTrigger key={n} value={n}>
              {n}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Tabs defaultValue="Plan" variant="segmented">
        <TabsList aria-label="Segmented strip">
          {NAMES.map((n) => (
            <TabsTrigger key={n} value={n}>
              {n}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Tabs defaultValue="Work" variant="pills">
        <TabsList aria-label="Pills strip">
          {NAMES.map((n) => (
            <TabsTrigger key={n} value={n}>
              {n}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}
`;export{e as default};