import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnalyzeSteps } from '../components/analyze/AnalyzeSteps'
import { MatchSummary } from '../components/analyze/MatchSummary'
import { MIN_POSTING_LENGTH, PostingForm, type PostingDraft } from '../components/analyze/PostingForm'
import { PostingXray } from '../components/analyze/PostingXray'
import { SkillReview } from '../components/analyze/SkillReview'
import { FormError } from '../components/auth/FormError'
import { analyzeJob, createJob, getMySkills, listSkills, type SkillMention } from '../lib/api'
import { segmentPosting, type ReviewSkill } from '../lib/match'
import { usePageTitle } from '../hooks/usePageTitle'

const ADDED_SKILL_LEVEL = 70

type Review = {
  text: string
  mentions: SkillMention[]
  skills: ReviewSkill[]
  catalog: { id: number; name: string }[]
  levels: Map<number, number>
}

export function AnalyzePage() {
  usePageTitle('Analyze a job')
  const navigate = useNavigate()
  const [draft, setDraft] = useState<PostingDraft>({ title: '', company: '', url: '', text: '' })
  const [review, setReview] = useState<Review | null>(null)
  const [editing, setEditing] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  async function handleAnalyze() {
    const text = draft.text.trim()
    if (text.length < MIN_POSTING_LENGTH) {
      setError(`Paste the whole posting. It needs at least ${MIN_POSTING_LENGTH} characters.`)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const [analysis, mySkills, catalog] = await Promise.all([analyzeJob(text), getMySkills(), listSkills()])
      const levels = new Map<number, number>()
      for (const row of mySkills) if (row.skill) levels.set(row.skill.id, row.level)
      setReview({
        text,
        mentions: analysis.mentions,
        catalog: catalog.map((skill) => ({ id: skill.id, name: skill.name })),
        levels,
        skills: analysis.skills.map((skill) => ({ ...skill, userLevel: levels.get(skill.skillId) ?? 0 })),
      })
      if (!draft.title.trim() && analysis.title) setDraft((current) => ({ ...current, title: analysis.title }))
      setEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not analyze the posting.')
    } finally {
      setBusy(false)
    }
  }

  function updateSkills(change: (skills: ReviewSkill[]) => ReviewSkill[]) {
    setReview((current) => (current ? { ...current, skills: change(current.skills) } : current))
  }

  async function handleSave() {
    if (!review) return
    if (!draft.title.trim()) {
      setSaveError('Add a job title first. Click "Edit the posting".')
      return
    }
    setSaving(true)
    setSaveError(null)
    try {
      const saved = await createJob(
        {
          title: draft.title.trim(),
          company: draft.company.trim() || undefined,
          url: draft.url.trim() || undefined,
          description: review.text,
        },
        review.skills.map((skill) => ({ skillId: skill.skillId, requiredLevel: skill.requiredLevel, importance: skill.importance })),
      )
      navigate(`/?job=${saved.id}`)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Could not save the job.')
      setSaving(false)
    }
  }

  const showReview = review && !editing
  const heading = showReview ? draft.title || 'Your job' : 'Analyze a job'

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="font-mono text-sm text-muted uppercase">{showReview ? 'Posting X-ray' : 'New job'}</p>
          <h1 className="mt-2.5 font-display text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">
            {heading}
            {showReview && draft.company ? <span className="text-muted"> at {draft.company}</span> : null}
          </h1>
          <p className="mt-3 text-muted">
            {showReview
              ? 'We marked every skill the posting asks for. Orange means you have it. Dashed blue means it is a gap.'
              : 'Paste a job posting. We find the skills it asks for and compare them with yours.'}
          </p>
        </div>
        <AnalyzeSteps current={showReview ? 1 : 0} />
      </div>

      {!showReview ? (
        <PostingForm draft={draft} busy={busy} error={error} onChange={setDraft} onSubmit={handleAnalyze} />
      ) : (
        <div className="flex flex-wrap items-start gap-5">
          <div className="min-w-0 flex-[3_1_560px]">
            <PostingXray segments={segmentPosting(review.text, review.mentions, review.skills)} onEdit={() => setEditing(true)} />
          </div>
          <aside className="flex min-w-0 flex-[2_1_360px] flex-col gap-5">
            <MatchSummary skills={review.skills} />
            <SkillReview
              skills={review.skills}
              addable={review.catalog.filter((option) => !review.skills.some((skill) => skill.skillId === option.id))}
              onToggleImportance={(skillId) =>
                updateSkills((skills) =>
                  skills.map((skill) =>
                    skill.skillId === skillId ? { ...skill, importance: skill.importance === 'required' ? 'nice_to_have' : 'required' } : skill,
                  ),
                )
              }
              onRemove={(skillId) => updateSkills((skills) => skills.filter((skill) => skill.skillId !== skillId))}
              onAdd={(skillId) => {
                const option = review.catalog.find((skill) => skill.id === skillId)
                if (!option) return
                updateSkills((skills) => [
                  ...skills,
                  { skillId, name: option.name, importance: 'required', requiredLevel: ADDED_SKILL_LEVEL, userLevel: review.levels.get(skillId) ?? 0 },
                ])
              }}
            />
            <FormError message={saveError} />
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || review.skills.length === 0}
              className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-you px-5 text-base font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save job and see my gaps'}
            </button>
            {review.skills.length === 0 && <p className="text-center text-sm text-muted">Add at least one skill to save this job.</p>}
          </aside>
        </div>
      )}
    </div>
  )
}
