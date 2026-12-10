import { isGap, type Segment } from '../../lib/match'
import { Card } from '../Card'
import { XrayLegend } from './XrayLegend'

type Props = {
  segments: Segment[]
  onEdit: () => void
}

export function PostingXray({ segments, onEdit }: Props) {
  return (
    <Card title="The posting" aside={<XrayLegend />}>
      <div className="text-base leading-[1.85] whitespace-pre-wrap text-fg/85">
        {segments.map((segment, index) =>
          segment.skill ? (
            <mark
              key={index}
              title={`${segment.skill.name}: you ${segment.skill.userLevel} / job ${segment.skill.requiredLevel}`}
              className={`rounded-sm px-0.5 text-fg ${
                isGap(segment.skill) ? 'border-b-2 border-dashed border-need bg-need/20' : 'border-b-2 border-you bg-you/20'
              }`}
            >
              {segment.text}
            </mark>
          ) : (
            <span key={index}>{segment.text}</span>
          ),
        )}
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="min-h-11 self-start rounded-xl border border-line-strong px-4 text-sm font-semibold transition-colors hover:border-you focus-visible:outline-2 focus-visible:outline-you"
      >
        Edit the posting
      </button>
    </Card>
  )
}
