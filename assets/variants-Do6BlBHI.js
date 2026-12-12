var e=`import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

/** The three variants. Each Tabs has a panel per tab: a tablist always controls something. */
export default function Variants() {
  return (
    <div className="flex w-full flex-col gap-8">
      <Tabs defaultValue="overview" variant="underline">
        <TabsList aria-label="Project sections">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="work">Work</TabsTrigger>
          <TabsTrigger value="plan">Plan</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="text-body text-muted-foreground">Underline: a page or an entity. Ink text, a 2px brand bar, one weight.</TabsContent>
        <TabsContent value="work" className="text-body text-muted-foreground">Work panel.</TabsContent>
        <TabsContent value="plan" className="text-body text-muted-foreground">Plan panel.</TabsContent>
      </Tabs>

      <Tabs defaultValue="notes" variant="segmented">
        <TabsList aria-label="Meeting panel">
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="linked">Linked</TabsTrigger>
          <TabsTrigger value="capture">Capture</TabsTrigger>
        </TabsList>
        <TabsContent value="notes" className="text-body text-muted-foreground">Segmented: a compact panel or dialog. A raised thumb on the track.</TabsContent>
        <TabsContent value="linked" className="text-body text-muted-foreground">Linked panel.</TabsContent>
        <TabsContent value="capture" className="text-body text-muted-foreground">Capture panel.</TabsContent>
      </Tabs>

      <Tabs defaultValue="all" variant="pills">
        <TabsList aria-label="Notification filter">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="people">People</TabsTrigger>
          <TabsTrigger value="work">Work</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="text-body text-muted-foreground">Pills: the row under an overlay title, with no track to hold a thumb.</TabsContent>
        <TabsContent value="people" className="text-body text-muted-foreground">People.</TabsContent>
        <TabsContent value="work" className="text-body text-muted-foreground">Work.</TabsContent>
      </Tabs>
    </div>
  )
}
`;export{e as default};