var e=`import { Kanban } from '@/components/icons/icons'

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

/** A count is plain muted tabular text, capped at 99+ and spoken with what it counts. CountBadge only for something that needs you. */
export default function Counts() {
  return (
    <div className="flex w-full flex-col gap-6">
      <Tabs defaultValue="board" variant="underline">
        <TabsList aria-label="Counts">
          <TabsTrigger value="board" icon={<Kanban aria-hidden />} count={12} countLabel="open items">
            Board
          </TabsTrigger>
          <TabsTrigger value="list" count={240} countLabel="items">
            List
          </TabsTrigger>
          <TabsTrigger value="done" count={0}>
            Done
          </TabsTrigger>
          <TabsTrigger value="mine" dot>
            Mine
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="unread" variant="pills">
        <TabsList aria-label="Conversation filter">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread" count={3} countLabel="unread conversations" badge="attention">
            Unread
          </TabsTrigger>
          <TabsTrigger value="people" count={14}>
            People
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
`;export{e as default};