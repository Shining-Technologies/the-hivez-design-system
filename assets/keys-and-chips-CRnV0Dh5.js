var e=`import { useState } from 'react'

import { Face } from '@/components/shared/people/Face'
import { Button } from '@/components/ui/button'
import { KeyChip } from '@/components/ui/key-chip'
import { RemovableChip } from '@/components/ui/removable-chip'

const START = ['Amina Rahman', 'Ben Carter', 'Chiara Rossi']

/** A key is Inter with tabular digits, never mono. A removable chip has a real remove button, named for what it removes. */
export default function KeysAndChips() {
  const [people, setPeople] = useState(START)
  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4 text-body">
        <KeyChip>PROJ-142</KeyChip>
        <KeyChip>NIM-1</KeyChip>
        <span className="inline-flex items-center gap-2">
          <KeyChip bare>PROJ-142</KeyChip> Fix the sign-in loop
        </span>
      </div>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        {people.map((name) => (
          <RemovableChip
            key={name}
            label={name}
            leading={<Face name={name} size="xs" />}
            onRemove={() => setPeople((list) => list.filter((n) => n !== name))}
          />
        ))}
        <RemovableChip label="Scope: this folder" tone="brand" onRemove={() => {}} />
        {/* FIX(removable-chip-danger): Before: no invalid chip shown. After: the danger tone, as the email chip inputs use for a bad address. */}
        <RemovableChip label="ada@example" tone="danger" onRemove={() => {}} />
        <RemovableChip label="Locked" disabled onRemove={() => {}} />
        {people.length < START.length && (
          <Button variant="link" size="sm" onClick={() => setPeople(START)}>
            Reset
          </Button>
        )}
      </div>
    </div>
  )
}
`;export{e as default};