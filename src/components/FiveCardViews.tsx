import type { ReactNode } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  Compass,
  FlaskConical,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import type { FiveCardLesson } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface CardFormulaBlockProps {
  lesson: FiveCardLesson;
  rawFormula?: string;
  extraFormulas?: Array<{
    label: string;
    expression: string;
    variables: Array<{ symbol: string; meaning: string }>;
  }>;
}

export function Card1DetailsView({
  lesson,
  rawFormula,
  extraFormulas,
}: CardFormulaBlockProps) {
  const { t } = useLanguage();
  const hasFormula = Boolean(rawFormula?.trim()) || (extraFormulas && extraFormulas.length > 0);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white border border-violet-100 p-4 space-y-1.5 shadow-sm">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700">
          {t.definitionLabel}
        </p>
        <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
          {lesson.card1.definition}
        </p>
      </div>

      {hasFormula ? (
        <div className="rounded-2xl bg-white border-2 border-indigo-200 p-4 space-y-3 shadow-sm">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-indigo-600 shrink-0" />
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
              {t.cardFormula}
            </p>
          </div>

          {extraFormulas && extraFormulas.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-2.5">
              {extraFormulas.map((f, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-indigo-50/60 border border-indigo-100 p-3 space-y-2"
                >
                  <p className="text-xs font-bold text-violet-800">{f.label}</p>
                  <p className="edu-formula text-sm sm:text-base font-extrabold text-indigo-950 bg-white rounded-lg px-3 py-1.5 border border-violet-100">
                    {f.expression}
                  </p>
                  {f.variables.length > 0 && (
                    <ul className="space-y-1 text-xs text-slate-700">
                      {f.variables.map((v, vi) => (
                        <li key={vi}>
                          <strong className="font-mono text-indigo-950">{v.symbol}</strong>{' '}
                          — {v.meaning}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-indigo-50/70 border border-indigo-100 px-4 py-3 text-center">
                <p className="edu-formula text-base sm:text-xl font-extrabold text-indigo-950">
                  {rawFormula}
                </p>
              </div>
              {lesson.card1.symbolExplanations.length > 0 && (
                <div className="grid sm:grid-cols-2 gap-2">
                  {lesson.card1.symbolExplanations.map((sym, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-slate-50 border border-indigo-100 px-3 py-2 flex items-start gap-2 text-xs sm:text-sm"
                    >
                      <span className="font-mono font-extrabold text-violet-800 bg-violet-50 border border-violet-100 rounded-md px-1.5 py-0.5 shrink-0">
                        {sym.symbol}
                      </span>
                      <span className="text-slate-700 leading-snug">{sym.meaning}</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {lesson.card1.formulaNote && (
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1 border-t border-indigo-50">
              {lesson.card1.formulaNote}
            </p>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-indigo-200 p-4 space-y-1.5 shadow-sm">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
            {t.cardRelation}
          </p>
          <p className="text-sm sm:text-[15px] font-medium text-indigo-950 leading-relaxed">
            {lesson.card1.formulaNote}
          </p>
        </div>
      )}

      {lesson.card1.prerequisiteBasics && (
        <div className="rounded-2xl bg-violet-50/70 border border-violet-100 p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-violet-800">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <p className="text-[11px] font-extrabold uppercase tracking-wider">
              {t.prerequisiteLabel}
            </p>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {lesson.card1.prerequisiteBasics}
          </p>
        </div>
      )}
    </div>
  );
}

export function Card2ExplanationView({
  lesson,
  supportingVisual,
}: {
  lesson: FiveCardLesson;
  supportingVisual?: ReactNode;
}) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white border border-sky-100 p-4 space-y-2 shadow-sm">
        <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
          {lesson.card2.overview}
        </p>
        {lesson.card2.whyWeStudy && (
          <div className="pt-2 border-t border-sky-50">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700 mb-1">
              {t.whyWeStudyLabel}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {lesson.card2.whyWeStudy}
            </p>
          </div>
        )}
      </div>

      {supportingVisual}

      {lesson.card2.keyCharacteristics.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            {t.keyCharacteristicsLabel}
          </p>
          <ul className="space-y-2 list-none pl-0">
            {lesson.card2.keyCharacteristics.map((char, idx) => (
              <li
                key={idx}
                className="rounded-xl bg-white border border-sky-100 px-3.5 py-2.5 flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed"
              >
                <span className="w-5 h-5 rounded-md bg-sky-100 text-sky-800 text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <span>{char}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {lesson.card2.subtopics.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">
            {t.subtopicsLabel}
          </p>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {lesson.card2.subtopics.map((sub, idx) => (
              <div
                key={`${sub.name}-${idx}`}
                className="rounded-2xl bg-white border border-indigo-100 p-3.5 space-y-1 shadow-sm"
              >
                <p className="text-xs sm:text-sm font-bold text-indigo-950">
                  {sub.name}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {sub.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Card3HowItWorksView({
  lesson,
  processVisual,
}: {
  lesson: FiveCardLesson;
  processVisual?: ReactNode;
}) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white border border-indigo-100 p-4 shadow-sm">
        <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
          {lesson.card3.howItWorksOverview}
        </p>
      </div>

      {processVisual}

      {lesson.card3.processSteps.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">
            {t.processStepsLabel}
          </p>
          <ol className="space-y-2.5 list-none pl-0">
            {lesson.card3.processSteps.map((step, idx) => (
              <li
                key={idx}
                className="rounded-2xl bg-white border border-indigo-100 p-4 flex items-start gap-3 shadow-sm"
              >
                <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-bold text-indigo-950">
                    {step.stepTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {step.explanation}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

export function Card4ExamplesView({ lesson }: { lesson: FiveCardLesson }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      {lesson.card4.examples.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
            {t.examplesSectionLabel}
          </p>
          <div className="space-y-3">
            {lesson.card4.examples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-teal-100 p-4 space-y-2 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-teal-100 text-teal-800 text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <h4 className="font-display text-sm sm:text-base font-extrabold text-indigo-950">
                    {ex.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-indigo-900 leading-relaxed">
                  {ex.problemOrContext}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-teal-50/60 border border-teal-100 rounded-xl px-3.5 py-2.5">
                  {ex.stepsOrDetails}
                </p>
                {ex.relevance && (
                  <p className="text-xs text-teal-900 leading-relaxed">
                    <strong className="font-bold">{t.relevanceLabel}:</strong>{' '}
                    {ex.relevance}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {lesson.card4.applications.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-sky-800">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <p className="text-[11px] font-extrabold uppercase tracking-wider">
              {t.applicationsSectionLabel}
            </p>
          </div>
          <ul className="space-y-2 list-none pl-0">
            {lesson.card4.applications.map((app, idx) => (
              <li
                key={idx}
                className="rounded-2xl bg-white border border-sky-100 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed shadow-sm"
              >
                <span className="w-5 h-5 rounded-md bg-sky-100 text-sky-800 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Card5RevisionView({ lesson }: { lesson: FiveCardLesson }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white border border-amber-200 p-4 space-y-2 shadow-sm">
        <div className="flex items-center gap-1.5 text-amber-800">
          <BookmarkCheck className="w-4 h-4 shrink-0" />
          <p className="text-[11px] font-extrabold uppercase tracking-wider">
            {t.revisionRecapLabel}
          </p>
        </div>
        <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
          {lesson.card5.recap}
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-2.5">
        <div className="rounded-2xl bg-white border border-violet-100 p-3.5 space-y-1 shadow-sm">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700">
            {t.revisionConceptsLabel}
          </p>
          <p className="text-xs text-slate-700 leading-relaxed">
            {lesson.card5.keyConceptsSummary}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-indigo-100 p-3.5 space-y-1 shadow-sm">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
            {t.revisionProcessLabel}
          </p>
          <p className="text-xs text-slate-700 leading-relaxed">
            {lesson.card5.howItWorksBrief}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-teal-100 p-3.5 space-y-1 shadow-sm">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">
            {t.revisionExamplesLabel}
          </p>
          <p className="text-xs text-slate-700 leading-relaxed">
            {lesson.card5.bestExamplesSummary}
          </p>
        </div>
      </div>

      {lesson.card5.commonMistakes.length > 0 && (
        <div className="rounded-2xl bg-rose-50/80 border border-rose-200 p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-rose-800">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <p className="text-[11px] font-extrabold uppercase tracking-wider">
              {t.commonMistakesLabel}
            </p>
          </div>
          <ul className="space-y-1.5 list-none pl-0 text-xs sm:text-sm text-rose-950 leading-relaxed">
            {lesson.card5.commonMistakes.map((m, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-bold text-rose-600 shrink-0">•</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        {lesson.card5.pointsToRemember.length > 0 && (
          <div className="rounded-2xl bg-white border border-emerald-200 p-4 space-y-2 shadow-sm">
            <div className="flex items-center gap-1.5 text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <p className="text-[11px] font-extrabold uppercase tracking-wider">
                {t.pointsToRememberLabel}
              </p>
            </div>
            <ul className="space-y-1.5 list-none pl-0 text-xs text-slate-800 leading-relaxed">
              {lesson.card5.pointsToRemember.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {lesson.card5.studyTips.length > 0 && (
          <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-800">
              <Lightbulb className="w-4 h-4 shrink-0" />
              <p className="text-[11px] font-extrabold uppercase tracking-wider">
                {t.studyTipsLabel}
              </p>
            </div>
            <ul className="space-y-1.5 list-none pl-0 text-xs text-amber-950 leading-relaxed">
              {lesson.card5.studyTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-amber-200/80 text-amber-900 text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
