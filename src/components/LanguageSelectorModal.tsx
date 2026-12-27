import { Globe } from 'lucide-react';
import type { AppLanguage } from '../i18n/translations';

interface LanguageSelectorModalProps {
  onSelect: (lang: AppLanguage) => void;
}

export function LanguageSelectorModal({ onSelect }: LanguageSelectorModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="eduverse-lang-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs"
    >
      <div className="bg-white w-full max-w-md rounded-2xl border border-slate-200 p-7 sm:p-8 text-center space-y-6 shadow-xl">
        <div className="w-12 h-12 mx-auto rounded-xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center">
          <Globe className="w-6 h-6" />
        </div>

        <div className="space-y-3">
          <h2
            id="eduverse-lang-modal-title"
            className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug"
          >
            Do you want to learn in English or Telugu?
          </h2>
          <p className="font-display text-base sm:text-lg font-semibold text-slate-700 leading-relaxed">
            మీరు ఇంగ్లీష్‌లో నేర్చుకోవాలనుకుంటున్నారా లేదా తెలుగులో నేర్చుకోవాలనుకుంటున్నారా?
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => onSelect('en')}
            className="py-3.5 px-5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white font-display font-semibold text-base transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF]"
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onSelect('te')}
            className="py-3.5 px-5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white font-display font-semibold text-base transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F766E]"
          >
            తెలుగు
          </button>
        </div>
      </div>
    </div>
  );
}
