var e=`import { ModuleSidebarCreateTrigger } from '@/components/shared/layout/sidebar/ModuleSidebarCreateTrigger'

/** The module sidebar's "+ New", \`primary\` \`md\`. \`label\` is the accessible name; \`menu\` draws the chevron. */
export default function SidebarNew() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ModuleSidebarCreateTrigger label="New meeting" />
      <ModuleSidebarCreateTrigger label="New" menu />
    </div>
  )
}
`;export{e as default};