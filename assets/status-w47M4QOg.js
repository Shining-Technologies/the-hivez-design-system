var e=`import { TriangleAlert } from '@/components/icons/icons'

import { Badge } from '@/components/ui/badge'

/** A status always has words. \`dot\`, \`icon\` and \`spinner\` are decorative: the text is the status. */
export default function Status() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="success" dot>
        Active
      </Badge>
      <Badge tone="info" dot>
        In progress
      </Badge>
      <Badge tone="warning" icon={<TriangleAlert />}>
        Offline · will retry
      </Badge>
      <Badge tone="danger" dot>
        Overdue
      </Badge>
      <Badge tone="info" spinner>
        Saving…
      </Badge>
      <Badge asChild size="sm">
        <a href="#/components/badge">12 open</a>
      </Badge>
    </div>
  )
}
`;export{e as default};