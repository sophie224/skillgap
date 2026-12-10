import type { FormEvent } from 'react'
import { FormError } from '../auth/FormError'
import { TextField } from '../auth/TextField'

export type PostingDraft = { title: string; company: string; url: string; text: string }

type Props = {
  draft: PostingDraft
  busy: boolean
  error: string | null
  onChange: (draft: PostingDraft) => void
  onSubmit: () => void
}

export const MIN_POSTING_LENGTH = 80

export function PostingForm({ draft, busy, error, onChange, onSubmit }: Props) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-3">
        <TextField id="title" label="Job title" placeholder="We can guess it from the posting" value={draft.title} onChange={(e) => onChange({ ...draft, title: e.target.value })} />
        <TextField id="company" label="Company (optional)" value={draft.company} onChange={(e) => onChange({ ...draft, company: e.target.value })} />
        <TextField
          id="url"
          label="Link (optional)"
          type="url"
          placeholder="https://"
          value={draft.url}
          onChange={(e) => onChange({ ...draft, url: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="posting" className="text-sm font-semibold">
          Job posting
        </label>
        <textarea
          id="posting"
          required
          minLength={MIN_POSTING_LENGTH}
          rows={14}
          placeholder="Paste the whole posting here: what you will do, what they ask for, nice to have…"
          value={draft.text}
          onChange={(e) => onChange({ ...draft, text: e.target.value })}
          className="rounded-xl border border-line-strong bg-raised px-4 py-3 text-[15px] leading-relaxed text-fg outline-none transition-colors placeholder:text-muted focus:border-you focus:ring-2 focus:ring-you/30"
        />
        <p className="text-xs text-muted">
          <span className="font-mono">{draft.text.length}</span> characters
        </p>
      </div>
      <FormError message={error} />
      <button
        type="submit"
        disabled={busy}
        className="min-h-13 self-start rounded-2xl bg-you px-6 text-[15px] font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you disabled:cursor-wait disabled:opacity-60"
      >
        {busy ? 'Reading the posting…' : 'Analyze the posting'}
      </button>
    </form>
  )
}
