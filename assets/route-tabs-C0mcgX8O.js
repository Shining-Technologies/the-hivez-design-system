var e=`import { RouteTabs } from '@/components/ui/route-tabs'

/** Each section is an address: a \`<nav>\` of real links with \`aria-current="page"\`, never \`role="tab"\`. Click one to move. */
export default function RouteTabsExample() {
  const items = [
    { to: '/', label: 'Board', end: true },
    { to: '/list', label: 'List', count: 12, countLabel: 'open items' },
    { to: '/timeline', label: 'Timeline' },
  ]
  return (
    <div className="flex w-full flex-col gap-6">
      <RouteTabs aria-label="Project views" items={items} />
      <RouteTabs aria-label="Project views, segmented" variant="segmented" size="sm" items={items} />
    </div>
  )
}
`;export{e as default};