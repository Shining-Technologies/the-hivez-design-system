var e=`import { useState, type KeyboardEvent } from 'react'

import { ComposerSuggestions } from '@/components/shared/inputs/ComposerSuggestions'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

const PEOPLE = [
  { id: 'amina', name: 'Amina Rahman', role: 'Design' },
  { id: 'ben', name: 'Ben Carter', role: 'Engineering' },
  { id: 'chiara', name: 'Chiara Rossi', role: 'Product' },
  { id: 'dev', name: 'Dev Patel', role: 'Engineering' },
]

/** The text after a trailing \`@\` that starts a word, or null when the caret is not in a mention. */
function mentionQuery(text: string): string | null {
  const match = /(?:^|\\s)@(\\w*)$/.exec(text)
  return match ? match[1] : null
}

/**
 * The panel every typeahead above a composer draws its list in (the @mention list, the \`/\` skill list). Type @ in the field.
 * Focus never leaves the field: the host keeps the listbox markup, the arrow keys and Enter, and \`ComposerSuggestions\` only
 * supplies the surface (solid, glass in a glass theme), the composer's width and the collision handling. Esc closes it.
 */
export default function ComposerSuggestionsExample() {
  const [text, setText] = useState('')
  const [active, setActive] = useState(0)
  const [dismissedFor, setDismissedFor] = useState<string | null>(null)

  const query = mentionQuery(text)
  const matches = query === null ? [] : PEOPLE.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
  const open = matches.length > 0 && dismissedFor !== text
  const current = Math.min(active, Math.max(matches.length - 1, 0))

  function pick(name: string) {
    setText((t) => t.replace(/@\\w*$/, \`@\${name} \`))
    setActive(0)
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (!open) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((current + step + matches.length) % matches.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      pick(matches[current].name)
    }
  }

  return (
    <div className="relative w-full max-w-md">
      {open && (
        <ComposerSuggestions onDismiss={() => setDismissedFor(text)}>
          <div id="mention-list" role="listbox" aria-label="Mention suggestions" className="py-1">
            {matches.map((p, i) => (
              <button
                key={p.id}
                id={\`mention-\${p.id}\`}
                type="button"
                role="option"
                aria-selected={i === current}
                // Pick on mouse down and keep the default from running, so the field never loses focus.
                onMouseDown={(e) => {
                  e.preventDefault()
                  pick(p.name)
                }}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm transition-colors',
                  i === current ? 'bg-brand-tint' : 'hover:bg-surface-glass-strong',
                )}
              >
                <span className="min-w-0 flex-1 truncate font-medium text-foreground">{p.name}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{p.role}</span>
              </button>
            ))}
            <p className="border-t border-hairline px-3 pt-1 text-[11px] text-label-muted">↑↓ to move · Enter to pick</p>
          </div>
        </ComposerSuggestions>
      )}
      <Textarea
        aria-label="Message"
        placeholder="Type @ to mention someone"
        rows={2}
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          setActive(0)
        }}
        onKeyDown={onKeyDown}
        aria-autocomplete="list"
        aria-controls={open ? 'mention-list' : undefined}
        aria-activedescendant={open ? \`mention-\${matches[current].id}\` : undefined}
      />
    </div>
  )
}
`;export{e as default};