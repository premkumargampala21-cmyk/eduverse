import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Calculator,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Sparkles,
  X,
} from 'lucide-react';
import type { ClassBand, MathSolveResponse } from '../data/types';
import { ThreeViewer } from './ThreeViewer';
import { MathFormula } from './MathFormula';
import { useLanguage } from '../i18n/LanguageContext';

interface MathAISolverProps {
  classBand: ClassBand;
  classNumber?: number;
  defaultTopicTitle?: string;
  language?: 'en' | 'te';
  onAiUsed: () => void;
}

const SAMPLE_QUESTIONS_EN = [
  'Find the volume and CSA of a cone with radius 7 cm and height 24 cm.',
  'A cuboid water tank is 12 m long, 8 m wide, and 5 m high. Find its volume and surface area.',
  'Find the volume and total surface area of a hemisphere of radius 7 cm.',
  'A cylindrical drum has diameter 14 cm and height 10 cm. Calculate its volume.',
];

const SAMPLE_QUESTIONS_TE = [
  'వ్యాసార్ధం 7 cm మరియు ఎత్తు 24 cm ఉన్న శంకువు ఘనపరిమాణం, వక్రతల వైశాల్యం కనుగొనండి.',
  '12 m పొడవు, 8 m వెడల్పు, 5 m ఎత్తు ఉన్న దీర్ఘఘన నీటి తొట్టె ఘనపరిమాణం మరియు ఉపరితల వైశాల్యం కనుగొనండి.',
  'వ్యాసార్ధం 7 cm ఉన్న అర్ధగోళం ఘనపరిమాణం మరియు సంపూర్ణతల వైశాల్యం కనుగొనండి.',
];

export function MathAISolver({
  classBand,
  classNumber,
  defaultTopicTitle,
  language: propLang,
  onAiUsed,
}: MathAISolverProps) {
  const { language: ctxLang, t, getClassLabel } = useLanguage();
  const language = propLang ?? ctxLang;
  const sampleQuestions = language === 'te' ? SAMPLE_QUESTIONS_TE : SAMPLE_QUESTIONS_EN;
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [question, setQuestion] = useState('');
  const [imageData, setImageData] = useState<{
    dataUrl: string;
    mimeType: string;
    name: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<MathSolveResponse | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const normalizedType = file.type === 'image/jpg' ? 'image/jpeg' : file.type;
    if (!/^image\/(jpeg|png|webp|gif)$/i.test(normalizedType)) {
      setError('Please upload a JPEG, PNG, WebP, or GIF photo of your math question.');
      e.target.value = '';
      return;
    }
    if (file.size > 4.5 * 1024 * 1024) {
      setError('Please choose an image smaller than 4.5 MB.');
      e.target.value = '';
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageData({ dataUrl: reader.result, mimeType: normalizedType, name: file.name });
      }
    };
    reader.onerror = () => {
      setError('Could not read that image file. Please try another photo.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const solve = async (promptText: string) => {
    if (loading) return;
    const trimmed = promptText.trim();
    if (!trimmed && !imageData) {
      setError('Please type a math problem or upload a question photo first.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/math-solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed || `Solve this ${defaultTopicTitle || 'mathematics'} question shown in the image step by step.`,
          classBand,
          classNumber,
          language,
          imageBase64: imageData?.dataUrl,
          imageMimeType: imageData?.mimeType,
        }),
      });
      const raw = await res.text();
      let data: (MathSolveResponse & { error?: string }) | null = null;
      if (raw) {
        try {
          data = JSON.parse(raw) as MathSolveResponse & { error?: string };
        } catch {
          throw new Error(
            res.status === 413
              ? 'Image is too large. Please upload a photo smaller than 4.5 MB.'
              : 'Could not reach the math solver right now. Please try again.'
          );
        }
      }
      if (!res.ok || !data) {
        throw new Error(data?.error || 'Could not solve this problem right now.');
      }
      setResult(data);
      onAiUsed();
    } catch (err) {
      const isNetworkErr =
        err instanceof TypeError && /fetch|network/i.test(err.message);
      setError(
        isNetworkErr
          ? 'Network error: could not reach the math solver server. Please check your connection and try again.'
          : err instanceof Error
            ? err.message
            : 'Something went wrong while solving. Please retry.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void solve(question);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
      <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
        <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
          <Calculator className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-sm sm:text-base text-slate-900">
            {t.mathSolverTitle}
          </h3>
          <p className="text-xs text-slate-500">
            {getClassLabel(classNumber, classBand)} · {t.mathSolverSub}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.mathSolverPlaceholder}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15 resize-none"
        />

        {imageData && (
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 border border-slate-200 p-2">
            <img
              src={imageData.dataUrl}
              alt="Uploaded math question preview"
              className="w-12 h-12 rounded-md object-cover border border-slate-200"
            />
            <span className="text-xs font-medium text-slate-800 truncate flex-1">
              {imageData.name}
            </span>
            <button
              type="button"
              onClick={() => setImageData(null)}
              aria-label="Remove uploaded image"
              className="w-7 h-7 rounded-md hover:bg-white text-slate-600 inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:border-[#1E40AF] hover:text-[#1E40AF] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ImagePlus className="w-3.5 h-3.5" />
            <span>{t.uploadPhoto}</span>
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#1E40AF] hover:bg-[#1E3A8A] text-white disabled:opacity-60 transition-colors cursor-pointer ml-auto"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{t.solving}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.solveButton}</span>
              </>
            )}
          </button>
        </div>

        {/* Quick examples */}
        {!result && (
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-semibold text-slate-500">
              {language === 'te' ? 'ఉదాహరణ ప్రయత్నించండి:' : 'Try an example:'}
            </p>
            <div className="flex flex-col gap-1.5">
              {sampleQuestions.slice(0, 3).map((sample, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setQuestion(sample);
                    void solve(sample);
                  }}
                  className="text-left text-xs px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] hover:bg-[#EFF6FF]/60 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        )}
      </form>

      {error && (
        <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
          {error}
        </div>
      )}

      {/* Rich Solution Output */}
      {result && (
        <div className="space-y-4 pt-4 border-t border-slate-200">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-[#1E40AF] uppercase tracking-wider">
              {result.concept}
            </p>
            <h4 className="font-display font-semibold text-base text-slate-900">
              {result.title}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">{result.problemSummary}</p>
          </div>

          {/* Dynamic 3D Model for Geometry/Mensuration problems */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              {language === 'te'
                ? 'ఇంటరాక్టివ్ 3D నమూనా (కొలతలతో)'
                : 'Interactive 3D Model (Highlighted Dimensions)'}
            </p>
            <ThreeViewer
              modelType={result.shapeType}
              title={result.title}
              dimensions={result.dimensions}
              unit={result.unit}
              highlightParts={result.highlightParts}
              compact
            />
          </div>

          {/* Given Values */}
          {result.givenValues.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-900">{t.givenValues}</p>
              <div className="grid grid-cols-2 gap-2">
                {result.givenValues.map((gv, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2"
                  >
                    <p className="text-[11px] font-medium text-slate-500">
                      {gv.label} ({gv.symbol})
                    </p>
                    <p className="text-xs font-semibold text-slate-900 mt-0.5 tabular-nums">
                      {gv.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formula & Substitution */}
          <div className="rounded-lg bg-[#EFF6FF]/70 border border-blue-200/80 p-3.5 space-y-2.5">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-[#1E40AF] uppercase tracking-wider">
                {t.formulaLabel}
              </p>
              <div className="text-slate-900">
                <MathFormula expression={result.formula} display />
              </div>
            </div>
            <div className="pt-2 border-t border-blue-200/70 space-y-1">
              <p className="text-[11px] font-semibold text-[#1E40AF] uppercase tracking-wider">
                {t.substitutionLabel}
              </p>
              <div className="text-slate-800">
                <MathFormula expression={result.substitution} display />
              </div>
            </div>
          </div>

          {/* Step-by-Step With WHY */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-900">
              {t.stepByStepLabel}
            </p>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
              {result.steps.map((st, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3 space-y-1"
                >
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-md bg-[#1E40AF] text-white text-[10px] font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {st.stepNumber || idx + 1}
                    </span>
                    <p className="text-xs font-semibold text-slate-900 font-mono leading-snug">
                      {st.expression}
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 pl-7 leading-relaxed">
                    <strong className="text-slate-800">
                      {language === 'te' ? 'కారణం:' : 'Why:'}
                    </strong>{' '}
                    {st.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Final Answer */}
          <div className="rounded-lg bg-[#F0FDFA] border border-teal-200 p-3.5 flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0" />
            <div>
              <p className="text-[10px] font-semibold text-[#0F766E] uppercase tracking-wider">
                {t.finalAnswerLabel}
              </p>
              <p className="font-display font-bold text-base text-slate-900 tabular-nums">
                {result.finalAnswer}
              </p>
            </div>
          </div>

          {/* Computed All Measurements */}
          {result.computedMeasurements.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-900">{t.measurementsLabel}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {result.computedMeasurements.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-slate-600">{m.label}</span>
                    <strong className="text-slate-900 tabular-nums">{m.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
