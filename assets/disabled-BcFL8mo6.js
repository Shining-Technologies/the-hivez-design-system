var e=`import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

/** A tab with a \`disabledReason\` keeps its place and its name (\`aria-disabled\`) and says why on hover and focus. Plain \`disabled\` is skipped by the arrow keys. */
export default function Disabled() {
  return (
    <Tabs defaultValue="work" variant="segmented">
      <TabsList aria-label="Project">
        <TabsTrigger value="work">Work</TabsTrigger>
        <TabsTrigger value="docs" disabled disabledReason="Needs the docs.view permission">
          Docs
        </TabsTrigger>
        <TabsTrigger value="plan" disabled>
          Plan
        </TabsTrigger>
      </TabsList>
      <TabsContent value="work" className="text-body text-muted-foreground">
        Hover or focus Docs to read why it is off.
      </TabsContent>
    </Tabs>
  )
}
`;export{e as default};