import type { TopicPartHotspot } from '../data/types';

interface TopicPartsSectionProps {
  sectionNumber: number;
  parts: TopicPartHotspot[];
  isTe?: boolean;
}

export function TopicPartsSection({
  sectionNumber,
  parts,
  isTe = false,
}: TopicPartsSectionProps) {
  if (parts.length === 0) return null;

  return (
    <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
      <div className="space-y-1">
        <h2 className="font-display text-xl font-semibold text-slate-900">
          {isTe
            ? `${sectionNumber}. ముఖ్య భాగాలు మరియు వాటి విధులు`
            : `${sectionNumber}. Parts and Their Functions`}
        </h2>
        <p className="text-sm text-slate-600">
          {isTe
            ? 'ప్రతి భాగం పేరు, దాని పని మరియు ఇతర భాగాలతో అది ఎలా కలిసి పనిచేస్తుందో గమనించండి.'
            : 'Key labelled components with their function and how each works with neighbouring parts.'}
        </p>
      </div>

      <ol className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden list-none pl-0 m-0">
        {parts.map((part, idx) => (
          <li key={part.id} className="p-4 sm:p-5 bg-white flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#1E40AF] font-display font-semibold text-xs flex items-center justify-center shrink-0 tabular-nums mt-0.5">
              {idx + 1}
            </span>
            <div className="space-y-1.5 min-w-0 flex-1">
              <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900">
                {part.name}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900">
                  {isTe ? 'విధి: ' : 'Function: '}
                </span>
                {part.explanation}
              </p>
              {part.worksWith && (
                <p className="text-sm text-slate-600 leading-relaxed">
                  <span className="font-semibold text-[#0F766E]">
                    {isTe ? 'ఇతర భాగాలతో సమన్వయం: ' : 'Works with: '}
                  </span>
                  {part.worksWith}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
