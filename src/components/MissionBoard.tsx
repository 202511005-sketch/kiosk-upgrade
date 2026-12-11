import React, { useState } from 'react';
import { Mission, GameMode } from '../types';
import { Locale, t, missionDescription, tx } from '../i18n';
import { Trophy, CheckCircle, Circle, ChevronDown, ChevronUp, Target } from 'lucide-react';

interface MissionBoardProps {
  mission: Mission;
  mode: GameMode;
  score: number;
  completedSteps: boolean[];
  locale?: Locale;
}

export default function MissionBoard({ mission, mode, score, completedSteps, locale = 'ko' }: MissionBoardProps) {
  const [expanded, setExpanded] = useState(false);
  const stepLabels = t(locale, 'steps');
  const description = mode === 'PRACTICE'
    ? t(locale, 'practiceGuide')
    : mission ? missionDescription(mission, locale) : tx(locale, '오늘의 미션을 확인해 주세요.');
  const doneCount = completedSteps.filter(Boolean).length;

  return (
    <section className="sticky top-0 z-40 rounded-b-2xl border-b-2 border-uiborder bg-cream/95 shadow-sm backdrop-blur-md" aria-label={tx(locale, "미션 및 주문 진행도")}>
      <div className="mx-auto max-w-xl p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 rounded-lg bg-mission-bg px-2.5 py-1 text-xs font-black text-[#856404]">
              {mode === 'TUTORIAL' ? '💡 ' + t(locale, 'tutorialMode') : mode === 'PRACTICE' ? '✨ ' + t(locale, 'practiceMode') : '🎮 ' + t(locale, 'gameMode')}
            </span>
            {mode !== 'PRACTICE' && mission?.difficulty && (
              <span className="shrink-0 text-[10px] font-bold text-wood-light">
                {mission.difficulty === 'HARD' ? t(locale, 'hard') : t(locale, 'easy')}
              </span>
            )}
            <span className="truncate text-xs font-bold text-wood-light">
              {doneCount}/5 {t(locale, 'progress')}
            </span>
          </div>
          {mode === 'GAME' && (
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-wood px-2.5 py-1 text-xs font-bold text-white">
              <Trophy size={13} />
              {score}{locale === 'en' ? '/50 pts' : locale === 'ja' ? '/50点' : locale === 'zh' ? '/50分' : '/50점'}
            </div>
          )}
          <button
            type="button"
            onClick={() => setExpanded(value => !value)}
            aria-expanded={expanded}
            className="flex min-h-10 shrink-0 items-center gap-1 rounded-xl border-2 border-uiborder bg-white px-3 py-2 text-xs font-extrabold text-wood hover:bg-mission-bg focus-visible:outline focus-visible:outline-4"
          >
            <Target size={14} />
            {expanded ? t(locale, 'hideMission') : t(locale, 'showMission')}
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {!expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-2 block w-full truncate rounded-lg bg-mission-bg px-3 py-2 text-left text-xs font-bold text-[#856404]"
            aria-label={tx(locale, "미션 내용 펼쳐 보기")}
          >
            🎯 {description}
          </button>
        )}

        {expanded && (
          <div className="mt-3 space-y-3">
            <div className="rounded-2xl border-2 border-[#F3E5AB] bg-mission-bg p-3">
              <h2 className="mb-1 text-[10px] font-black uppercase tracking-wider text-[#856404]">
                {mode === 'PRACTICE' ? t(locale, 'practiceMode') : t(locale, 'mission')}
              </h2>
              <p className="whitespace-pre-line text-xs font-bold leading-relaxed text-[#856404] sm:text-sm">
                {description}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-uiborder pt-2">
              <span className="shrink-0 text-[10px] font-bold text-wood/60">{t(locale, 'orderProgress')}</span>
              <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-1">
                {stepLabels.map((label, idx) => (
                  <div key={label} className="flex items-center gap-1">
                    {completedSteps[idx]
                      ? <CheckCircle size={13} className="text-sage" />
                      : <Circle size={13} className="text-uiborder" />}
                    <span className={`text-[10px] font-semibold ${completedSteps[idx] ? 'text-sage' : 'text-wood/50'}`}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
