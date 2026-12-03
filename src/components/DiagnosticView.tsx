import React, { useState } from 'react';
import { ArrowRight, AlertTriangle, Check, RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  CRITERION_LABELS,
  PRIORITY_LABELS,
  STAGE_META,
} from '../data/knowledgeBase';
import {
  AcademicStage,
  ActiveSection,
  CriterionKey,
  PriorityKey,
  RankedPathwayResult,
  StudentProfile,
} from '../types/decision';

interface DiagnosticViewProps {
  profile: StudentProfile;
  rankedResults: RankedPathwayResult[];
  selectedPathwayId: string;
  onUpdateProfile: (updater: (prev: StudentProfile) => StudentProfile) => void;
  onResetProfile: () => void;
  onSelectPathway: (pathwayId: string) => void;
  onNavigate: (section: ActiveSection) => void;
}

const STAGES: AcademicStage[] = ['post_10', 'class_11_12', 'college_early', 'college_late'];

const PIPELINE_STEPS: { num: string; title: string; target: ActiveSection; detail: string }[] = [
  { num: '01', title: 'Choose Direction', target: 'diagnostic', detail: 'Match stream or career track' },
  { num: '02', title: 'Weigh Trade-offs', target: 'compare', detail: 'Inspect doors opened & closed' },
  { num: '03', title: 'Study & Build', target: 'roadmap', detail: 'Ordered skills & 3 real projects' },
  { num: '04', title: 'Compete & Apply', target: 'opportunities', detail: 'Hackathons, courses & internships' },
  { num: '05', title: 'Audit Readiness', target: 'readiness', detail: 'Track evidence & first job funnel' },
];

export const DiagnosticView: React.FC<DiagnosticViewProps> = ({
  profile,
  rankedResults,
  selectedPathwayId,
  onUpdateProfile,
  onResetProfile,
  onSelectPathway,
  onNavigate,
}) => {
  const [expandedBreakdownId, setExpandedBreakdownId] = useState<string | null>(
    rankedResults[0]?.pathway.id ?? null
  );

  const stageInfo = STAGE_META[profile.stage];
  const criteriaKeys = Object.keys(CRITERION_LABELS) as CriterionKey[];
  const priorityKeys = Object.keys(PRIORITY_LABELS) as PriorityKey[];

  return (
    <div className="space-y-10">
      {/* Hero & Interactive Step-by-Step Pipeline Diagram */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium text-blue-700 tracking-wide">
              Step-by-step educational decision support · {stageInfo.shortLabel}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight [text-wrap:balance]">
              Stop guessing what to study, build, or apply for next.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {stageInfo.primaryQuestion} Adjust your real constraints and strengths below—every
              recommendation calculates explicit fit, prerequisite gaps, and opportunity cost so you can
              commit with clarity.
            </p>
          </div>

          {/* Interactive SVG + Step Flow Navigator */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-700">
                Your 5-Stage Progression Flow
              </span>
              <span className="text-xs font-mono text-slate-500">Click any stage</span>
            </div>
            <div className="space-y-1.5">
              {PIPELINE_STEPS.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => onNavigate(step.target)}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md text-left bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-semibold text-blue-700 shrink-0">
                      {step.num}.
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">
                        {step.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{step.detail}</div>
                    </div>
                  </div>
                  {idx === 0 ? (
                    <span className="text-xs font-medium text-blue-700 shrink-0">Active</span>
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Two-Zone Decision Matrix Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Interactive Parameter & Constraint Deck */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-blue-700" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                Student Profile & Constraints
              </h2>
            </div>
            <button
              type="button"
              onClick={onResetProfile}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          {/* 1. Academic Stage Selector */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-800">
              1. Where are you right now?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {STAGES.map((stageKey) => {
                const active = profile.stage === stageKey;
                return (
                  <button
                    key={stageKey}
                    type="button"
                    onClick={() =>
                      onUpdateProfile((prev) => ({
                        ...prev,
                        stage: stageKey,
                      }))
                    }
                    className={`px-3 py-2.5 text-left rounded-lg border text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                      active
                        ? 'bg-blue-700 border-blue-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <span className="block truncate">{STAGE_META[stageKey].shortLabel}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">{stageInfo.summary}</p>
          </div>

          {/* 2. Hard Constraints: Math & Weekly Hours */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-semibold text-slate-800">
                  2. Keeping / Studying Mathematics?
                </span>
                <span className="text-xs text-slate-500">
                  Impacts engineering, economics, data & quant eligibility
                </span>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProfile((prev) => ({ ...prev, hasMathematics: true }))
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    profile.hasMathematics
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProfile((prev) => ({ ...prev, hasMathematics: false }))
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    !profile.hasMathematics
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="weekly-hours-slider" className="font-semibold text-slate-800">
                  Weekly Self-Study / Building Time
                </label>
                <span className="font-mono font-semibold text-blue-700 tabular-nums">
                  {profile.weeklyHours} hrs/wk
                </span>
              </div>
              <input
                id="weekly-hours-slider"
                type="range"
                min={4}
                max={35}
                step={1}
                value={profile.weeklyHours}
                onChange={(e) =>
                  onUpdateProfile((prev) => ({
                    ...prev,
                    weeklyHours: Number(e.target.value),
                  }))
                }
                className="w-full accent-blue-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>4 hrs/wk</span>
                <span>15 hrs/wk</span>
                <span>35 hrs/wk</span>
              </div>
            </div>
          </div>

          {/* 3. Strengths & Working Style */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-800">
              3. Honest Self-Rating (1 = Low, 5 = High)
            </h3>
            {criteriaKeys.map((key) => {
              const meta = CRITERION_LABELS[key];
              const value = profile.affinities[key];
              return (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <label htmlFor={`crit-${key}`} className="font-medium text-slate-800">
                      {meta.label}
                    </label>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                      {value} / 5
                    </span>
                  </div>
                  <input
                    id={`crit-${key}`}
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={value}
                    onChange={(e) =>
                      onUpdateProfile((prev) => ({
                        ...prev,
                        affinities: {
                          ...prev.affinities,
                          [key]: Number(e.target.value),
                        },
                      }))
                    }
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                  <p className="text-[11px] text-slate-500">{meta.description}</p>
                </div>
              );
            })}
          </div>

          {/* 4. Decision Priority Weights */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-800">
              4. What Matters Most in Your Decision?
            </h3>
            {priorityKeys.map((key) => {
              const meta = PRIORITY_LABELS[key];
              const value = profile.priorities[key];
              return (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <label htmlFor={`prio-${key}`} className="font-medium text-slate-800">
                      {meta.label}
                    </label>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                      Weight {value}
                    </span>
                  </div>
                  <input
                    id={`prio-${key}`}
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={value}
                    onChange={(e) =>
                      onUpdateProfile((prev) => ({
                        ...prev,
                        priorities: {
                          ...prev.priorities,
                          [key]: Number(e.target.value),
                        },
                      }))
                    }
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Zone: Ranked Decision Matrix Results */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {stageInfo.decisionScope === 'stream'
                  ? 'Ranked Stream & Subject Decisions'
                  : 'Ranked Career Track Decisions'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Computed from your 5 affinity criteria (60% weight) and 4 priority preferences (40%
                weight), adjusted for prerequisites.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap shrink-0"
            >
              Open Side-by-Side Matrix →
            </button>
          </div>

          <div className="space-y-4">
            {rankedResults.map((result, index) => {
              const { pathway } = result;
              const isSelected = pathway.id === selectedPathwayId;
              const isExpanded = expandedBreakdownId === pathway.id;

              return (
                <article
                  key={pathway.id}
                  className={`bg-white border rounded-xl p-5 sm:p-6 transition-colors duration-150 ${
                    isSelected
                      ? 'border-blue-700 ring-1 ring-blue-700/15'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Top row: Rank & Title + Composite Alignment */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-900">
                          0{index + 1}.
                        </span>
                        <span>{pathway.switchingFlexibility} Flexibility</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          ~{result.projectedReadyWeeks} wks roadmap at {profile.weeklyHours}h/wk
                        </span>
                        {isSelected && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-blue-700">
                              Locked Primary Path
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {pathway.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{pathway.tagline}</p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                        {result.compositeScore}
                        <span className="text-sm font-normal text-slate-400">/100</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                        Fit {result.affinityMatchScore}% · Priority {result.priorityAlignmentScore}%
                      </div>
                    </div>
                  </div>

                  {/* Prerequisite Alerts (Dual coded: icon + explicit text) */}
                  {result.prerequisiteAlerts.length > 0 && (
                    <div className="mt-4 p-3.5 bg-amber-50 border border-amber-200 rounded-lg space-y-1.5">
                      {result.prerequisiteAlerts.map((alert) => (
                        <div key={alert} className="flex items-start gap-2 text-xs text-amber-900">
                          <AlertTriangle
                            className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{alert}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Explicit Trade-off / Opportunity Cost */}
                  <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="font-semibold text-slate-800 block mb-1">
                        What this unlocks
                      </span>
                      <ul className="space-y-1 text-slate-600">
                        {pathway.doorsOpened.slice(0, 2).map((door) => (
                          <li key={door}>— {door}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 block mb-1">
                        Trade-off & opportunity cost
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        {pathway.doorsClosedOrTradeoff}
                      </p>
                    </div>
                  </div>

                  {/* Transparent Factor Contribution Drawer */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-800">
                          Factor-by-Factor Alignment Breakdown
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          Max 12.0 pts per criterion
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {result.factorContributions.map((factor) => {
                          const pct = Math.round(
                            (factor.scoreContribution / factor.maxContribution) * 100
                          );
                          return (
                            <div key={factor.label} className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-700 font-medium">{factor.label}</span>
                                <span className="font-mono text-slate-700 tabular-nums">
                                  {factor.scoreContribution.toFixed(1)} / {factor.maxContribution}
                                </span>
                              </div>
                              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-blue-700 rounded-full transition-all duration-200"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <p className="text-[11px] text-slate-500">{factor.note}</p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-2 text-xs text-slate-600">
                        <span className="font-semibold text-slate-800">Primary Risk & Mitigation: </span>
                        {pathway.riskFactor} {pathway.mitigationPlan}
                      </div>
                    </div>
                  )}

                  {/* Card Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedBreakdownId(isExpanded ? null : pathway.id)
                      }
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 underline-offset-4 hover:underline py-1.5 whitespace-nowrap"
                    >
                      {isExpanded ? 'Hide score math' : 'Inspect score math & risk'}
                    </button>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPathway(pathway.id);
                          onNavigate('roadmap');
                        }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                          isSelected
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Open Active Roadmap
                          </>
                        ) : (
                          <>
                            Lock Path & View Roadmap
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
