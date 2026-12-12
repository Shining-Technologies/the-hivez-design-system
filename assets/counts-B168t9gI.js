var e=`import { Bell, MessageSquare } from '@/components/icons/icons'

import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'

/** 18px, capped at 99+, hidden at 0, named for a screen reader unless the host control already names it (\`decorative\`). */
export default function Counts() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <span className="inline-flex items-center gap-2 text-body">
        Unread <CountBadge count={3} label="unread messages" />
      </span>
      <span className="inline-flex items-center gap-2 text-body">
        Capped <CountBadge count={240} label="unread messages" />
      </span>
      <span className="inline-flex items-center gap-2 text-body">
        Danger <CountBadge count={5} tone="danger" label="failed jobs" />
      </span>
      <span className="inline-flex items-center gap-2 text-body">
        Muted <CountBadge count={12} tone="muted" label="files" />
      </span>
      <span className="inline-flex items-center gap-2 text-body">
        Zero draws nothing <CountBadge count={0} />
      </span>
      <span className="relative inline-flex">
        <Button variant="secondary" size="icon" aria-label="Notifications, 4 unread">
          <Bell aria-hidden />
        </Button>
        <CountBadge count={4} overlay="background" decorative />
      </span>
      <span className="relative inline-flex">
        <Button variant="secondary" size="icon" aria-label="Messages, 120 unread">
          <MessageSquare aria-hidden />
        </Button>
        <CountBadge count={120} tone="danger" overlay="background" decorative />
      </span>
    </div>
  )
}
`;export{e as default};