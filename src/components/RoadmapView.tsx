import React, { useState } from 'react';
import { ArrowRight, CheckSquare, Square, ExternalLink } from 'lucide-react';
import { PATHWAYS, STAGE_META } from '../data/knowledgeBase';
import {
  ActiveSection,
  PathwayOption,
  StepProgress,
  StudentProfile,
} from '../types/decision';

interface RoadmapViewProps {
  profile: StudentProfile;
  selectedPathway: PathwayOption;
  stepProgress: Record<string, StepProgress>;
  onSelectPathway: (id: string) => void;
  onToggleStep: (stepId: string) => void;
  onUpdateEvidence: (stepId: string, note: string) => void;
  onNavigate: (section: ActiveSection) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  profile,
  selectedPathway,
  stepProgress,
  onSelectPathway,
  onToggleStep,
  onUpdateEvidence,
  onNavigate,
}) => {
  const [phaseFilter, setPhaseFilter] = useState<'all' | 1 | 2 | 3 | 4 | 5>('all');

  const totalHours = selectedPathway.roadmapSteps.reduce(
    (sum, s) => sum + s.estimatedHours,
    0
  );
  const completedStepsCount = selectedPathway.roadmapSteps.filter(
    (s) => stepProgress[s.id]?.completed
  ).length;
  const completedHours = selectedPathway.roadmapSteps
    .filter((s) => stepProgress[s.id]?.completed)
    .reduce((sum, s) => sum + s.estimatedHours, 0);

  const completionPct = Math.round(
    (completedStepsCount / Math.max(1, selectedPathway.roadmapSteps.length)) * 100
  );
  const remainingHours = Math.max(0, totalHours - completedHours);
  const estimatedWeeksLeft = Math.ceil(remainingHours / Math.max(4, profile.weeklyHours));

  const visibleSteps =
    phaseFilter === 'all'
      ? selectedPathway.roadmapSteps
      : selectedPathway.roadmapSteps.filter((s) => s.phase === phaseFilter);

  return (
    <div className="space-y-8">
      {/* Top Pathway Selector & Progress Overview */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-blue-700">
                Active Execution Roadmap
              </span>
              <span aria-hidden="true">·</span>
              <span>{STAGE_META[profile.stage].shortLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {totalHours} hrs total (~{Math.ceil(totalHours / Math.max(4, profile.weeklyHours))}{' '}
                wks at {profile.weeklyHours}h/wk)
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 [text-wrap:balance]">
              {selectedPathway.name}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedPathway.overview}
            </p>
          </div>

          {/* Pathway Switcher Dropdown for quick exploration */}
          <div className="shrink-0 space-y-1.5 min-w-[240px]">
            <label
              htmlFor="roadmap-pathway-select"
              className="block text-xs font-semibold text-slate-700"
            >
              Switch Active Pathway
            </label>
            <select
              id="roadmap-pathway-select"
              value={selectedPathway.id}
              onChange={(e) => onSelectPathway(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
            >
              <optgroup label="Class 10–12 Streams">
                {PATHWAYS.filter((p) => p.category === 'stream').map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortName}
                  </option>
                ))}
              </optgroup>
              <optgroup label="College & Grad Career Tracks">
                {PATHWAYS.filter((p) => p.category === 'career_track').map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortName}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* 4-Column Quantitative Progress Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-slate-100">
          <div>
            <div className="text-xs text-slate-500">Milestones Verified</div>
            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-0.5">
              {completedStepsCount} / {selectedPathway.roadmapSteps.length}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Completion</div>
            <div className="font-mono text-xl font-bold text-blue-700 tabular-nums mt-0.5">
              {completionPct}%
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Remaining Study & Build</div>
            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-0.5">
              {remainingHours} hrs
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Projected Finish</div>
            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-0.5">
              {estimatedWeeksLeft === 0 ? 'Complete' : `${estimatedWeeksLeft} wks`}
            </div>
          </div>
        </div>

        {/* Interactive Phase Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {[
              { id: 'all', label: 'All 5 Phases' },
              { id: 1, label: '01. Study' },
              { id: 2, label: '02. Skills' },
              { id: 3, label: '03. Projects' },
              { id: 4, label: '04. Hackathons' },
              { id: 5, label: '05. Internships & Job' },
            ].map((tab) => {
              const active = phaseFilter === tab.id;
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setPhaseFilter(tab.id as typeof phaseFilter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('opportunities')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap shrink-0"
          >
            View Matching Courses & Hackathons
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Sequential Phase Cards */}
      <div className="space-y-4">
        {visibleSteps.map((step) => {
          const state = stepProgress[step.id] ?? { completed: false, evidenceNote: '' };
          const weeksForStep = Math.max(
            1,
            Math.ceil(step.estimatedHours / Math.max(4, profile.weeklyHours))
          );

          return (
            <article
              key={step.id}
              className={`bg-white border rounded-xl p-6 transition-colors duration-150 ${
                state.completed ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">
                      0{step.phase}. {step.phaseLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      ~{step.estimatedHours} hrs ({weeksForStep} wks)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        state.completed
                          ? 'font-semibold text-emerald-700'
                          : 'text-slate-500'
                      }
                    >
                      {state.completed ? 'Verified Complete' : 'In Queue'}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {step.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.actionSummary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleStep(step.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    state.completed
                      ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
                      : 'bg-white border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  {state.completed ? (
                    <>
                      <CheckSquare className="w-4 h-4" aria-hidden="true" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Square className="w-4 h-4" aria-hidden="true" />
                      Mark Complete
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
                <div className="lg:col-span-5 space-y-1">
                  <span className="font-semibold text-slate-800 block">
                    Mastery Verification Gate
                  </span>
                  <p className="text-slate-600 leading-relaxed">{step.masteryCriterion}</p>
                </div>

                <div className="lg:col-span-3 space-y-1">
                  <span className="font-semibold text-slate-800 block">
                    Recommended Starting Material
                  </span>
                  <ul className="space-y-1 text-slate-600">
                    {step.recommendedResources.map((res) => (
                      <li key={res}>— {res}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4 space-y-1.5">
                  <label
                    htmlFor={`evidence-${step.id}`}
                    className="font-semibold text-slate-800 block"
                  >
                    Your Proof / Evidence Note (Saved Automatically)
                  </label>
                  <input
                    id={`evidence-${step.id}`}
                    type="text"
                    value={state.evidenceNote}
                    onChange={(e) => onUpdateEvidence(step.id, e.target.value)}
                    placeholder="Paste GitHub URL, Notion link, or test score..."
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Concrete Proof-of-Work Project Blueprints */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Three Tiered Proof-of-Work Projects
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Build these sequentially to replace generic tutorials with verifiable work employers
              and mentors can inspect.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Starter → Intermediate → Capstone
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {selectedPathway.projects.map((proj) => (
            <div
              key={proj.id}
              className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between space-y-4 bg-slate-50/40"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-blue-700">{proj.tier} Project</span>
                  <span className="font-mono tabular-nums">{proj.estimatedWeeks} weeks</span>
                </div>
                <h3 className="font-display text-base font-bold text-slate-900">{proj.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-800">Problem: </span>
                  {proj.problemStatement}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-200/80 text-xs">
                <div>
                  <span className="font-semibold text-slate-800">Tools: </span>
                  <span className="text-slate-600">{proj.stackOrTools.join(' · ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Verifiable Output: </span>
                  <span className="text-slate-600">{proj.deliverableProof}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Targeted Hackathons & Internship Channels Summary */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">
              Recommended Hackathons & Challenges
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('opportunities')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              Explore Directory
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
          <ul className="space-y-2 text-xs text-slate-700 pt-1">
            {selectedPathway.recommendedHackathons.map((h) => (
              <li key={h} className="py-1.5 border-b border-slate-100 last:border-b-0">
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">
              Where to Find Internships & First Roles
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('readiness')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              Track Applications
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
          <ul className="space-y-2 text-xs text-slate-700 pt-1">
            {selectedPathway.internshipChannels.map((c) => (
              <li key={c} className="py-1.5 border-b border-slate-100 last:border-b-0">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
