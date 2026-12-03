import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { STAGE_META } from '../data/knowledgeBase';
import {
  ApplicationEntry,
  ApplicationStatus,
  OpportunityType,
  PathwayOption,
  StepProgress,
  StudentProfile,
  WeeklyAllocation,
} from '../types/decision';
import { evaluateWeeklyAllocation } from '../utils/decisionEngine';

interface ReadinessViewProps {
  profile: StudentProfile;
  selectedPathway: PathwayOption;
  stepProgress: Record<string, StepProgress>;
  weeklyAllocation: WeeklyAllocation;
  applications: ApplicationEntry[];
  savedOpportunitiesCount: number;
  onUpdateAllocation: (next: WeeklyAllocation) => void;
  onAddApplication: (entry: ApplicationEntry) => void;
  onUpdateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  onDeleteApplication: (id: string) => void;
  onOpenDossier: () => void;
}

const STATUS_OPTIONS: ApplicationStatus[] = [
  'Planned',
  'Applied',
  'Assessment',
  'Interview',
  'Offer / Selected',
  'Archived',
];

export const ReadinessView: React.FC<ReadinessViewProps> = ({
  profile,
  selectedPathway,
  stepProgress,
  weeklyAllocation,
  applications,
  savedOpportunitiesCount,
  onUpdateAllocation,
  onAddApplication,
  onUpdateApplicationStatus,
  onDeleteApplication,
  onOpenDossier,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newType, setNewType] = useState<OpportunityType>('Internship');
  const [newDate, setNewDate] = useState('2027-01-10');
  const [newNextAction, setNewNextAction] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ApplicationStatus>('All');

  // Evidence-derived pillar progress (strictly computed from user's real actions)
  const steps = selectedPathway.roadmapSteps;
  const getPhaseStats = (phases: number[]) => {
    const matching = steps.filter((s) => phases.includes(s.phase));
    const done = matching.filter((s) => stepProgress[s.id]?.completed).length;
    const withEvidence = matching.filter(
      (s) => (stepProgress[s.id]?.evidenceNote ?? '').trim().length > 0
    ).length;
    return { done, total: matching.length, withEvidence };
  };

  const studyStats = getPhaseStats([1]);
  const skillStats = getPhaseStats([2]);
  const buildStats = getPhaseStats([3, 4]);
  const marketStats = getPhaseStats([5]);
  const activeApps = applications.filter((a) => a.status !== 'Archived');
  const submittedApps = applications.filter((a) =>
    ['Applied', 'Assessment', 'Interview', 'Offer / Selected'].includes(a.status)
  );

  // Allocation normalization helper so percentages always total 100%
  const handleSliderChange = (key: keyof WeeklyAllocation, rawValue: number) => {
    const clamped = Math.max(0, Math.min(100, rawValue));
    const otherKeys = (Object.keys(weeklyAllocation) as (keyof WeeklyAllocation)[]).filter(
      (k) => k !== key
    );
    const remaining = 100 - clamped;
    const currentOthersSum = otherKeys.reduce((sum, k) => sum + weeklyAllocation[k], 0);

    const updated: WeeklyAllocation = { ...weeklyAllocation, [key]: clamped };
    if (currentOthersSum === 0) {
      const share = Math.floor(remaining / otherKeys.length);
      otherKeys.forEach((k, idx) => {
        updated[k] =
          idx === otherKeys.length - 1 ? remaining - share * (otherKeys.length - 1) : share;
      });
    } else {
      let running = 0;
      otherKeys.forEach((k, idx) => {
        if (idx === otherKeys.length - 1) {
          updated[k] = Math.max(0, remaining - running);
        } else {
          const val = Math.round((weeklyAllocation[k] / currentOthersSum) * remaining);
          updated[k] = val;
          running += val;
        }
      });
    }
    onUpdateAllocation(updated);
  };

  const allocationCheck = evaluateWeeklyAllocation(weeklyAllocation, profile.stage);

  const handleLogApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newOrg.trim()) return;
    onAddApplication({
      id: `app-${Date.now()}`,
      title: newTitle.trim(),
      organizationOrPlatform: newOrg.trim(),
      type: newType,
      status: 'Planned',
      targetDate: newDate,
      nextAction: newNextAction.trim() || 'Submit tailored resume + project proof',
    });
    setNewTitle('');
    setNewOrg('');
    setNewNextAction('');
  };

  const visibleApps =
    statusFilter === 'All'
      ? applications
      : applications.filter((a) => a.status === statusFilter);

  const hoursFor = (pct: number) =>
    ((pct / 100) * profile.weeklyHours).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Header + Evidence-Based Readiness Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-blue-700">
              Evidence & Execution Ledger · {STAGE_META[profile.stage].shortLabel} ·{' '}
              {selectedPathway.shortName}
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 [text-wrap:balance]">
              Verify readiness with proof, not guesswork.
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Every metric below reflects only completed roadmap milestones, attached proof links,
              and tracked applications—plus your weekly time budget.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDossier}
            className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
          >
            Preview Printable Dossier
          </button>
        </div>

        {/* 4 Evidence Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-5 border-t border-slate-100">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500">01. Core Study Foundation</div>
            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
              {studyStats.done}/{studyStats.total} verified
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              {studyStats.withEvidence} proof note{studyStats.withEvidence === 1 ? '' : 's'} logged
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500">02. Applied Skill Practice</div>
            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
              {skillStats.done}/{skillStats.total} verified
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              {skillStats.withEvidence} proof note{skillStats.withEvidence === 1 ? '' : 's'} logged
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500">
              03. Projects & Hackathons
            </div>
            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
              {buildStats.done}/{buildStats.total} verified
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              {selectedPathway.projects.length} blueprints in roadmap
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500">04. Market & Applications</div>
            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
              {submittedApps.length} submitted / {activeApps.length} active
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              {marketStats.done}/{marketStats.total} prep steps · {savedOpportunitiesCount} saved
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Time Budget Allocator */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Weekly Time Budget Simulator ({profile.weeklyHours} hrs/wk total)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Prevent tutorial dependency by balancing theory, building, and applications across
              your available hours.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold shrink-0 ${
              allocationCheck.status === 'Balanced'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {allocationCheck.status === 'Balanced' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            )}
            <span>
              {allocationCheck.status}: {allocationCheck.headline}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              key: 'coreStudyPct' as const,
              label: 'Core Academics / Study',
              hint: 'Syllabus, textbooks, fundamentals',
            },
            {
              key: 'skillPracticePct' as const,
              label: 'Deliberate Skill Drills',
              hint: 'Coding katas, SQL, Figma drills',
            },
            {
              key: 'projectBuildingPct' as const,
              label: 'Projects & Hackathons',
              hint: 'Building deployable proof-of-work',
            },
            {
              key: 'applicationsOutreachPct' as const,
              label: 'Applications & Outreach',
              hint: 'Portals, cold emails, mock interviews',
            },
          ].map((bucket) => {
            const val = weeklyAllocation[bucket.key];
            return (
              <div key={bucket.key} className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`alloc-${bucket.key}`} className="font-semibold text-slate-800">
                    {bucket.label}
                  </label>
                  <span className="font-mono font-semibold text-blue-700 tabular-nums">
                    {val}% ({hoursFor(val)}h)
                  </span>
                </div>
                <input
                  id={`alloc-${bucket.key}`}
                  type="range"
                  min={0}
                  max={85}
                  step={5}
                  value={val}
                  onChange={(e) => handleSliderChange(bucket.key, Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <p className="text-[11px] text-slate-500">{bucket.hint}</p>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-600 pt-2 border-t border-slate-100">
          <span className="font-semibold text-slate-800">Diagnostic Feedback: </span>
          {allocationCheck.guidance}
        </p>
      </section>

      {/* Application & Hackathon Execution Tracker */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Courses, Hackathons & Internship Pipeline
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Keep every deadline, submission status, and follow-up action in one operational
              table.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {(['All', 'Planned', 'Applied', 'Interview', 'Offer / Selected'] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    statusFilter === tab
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        {/* Add Entry Form */}
        <form
          onSubmit={handleLogApplication}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4 items-end"
        >
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Role / Hackathon / Course *
            </label>
            <input
              required
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. SDE Intern (Summer)"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Company / Portal *
            </label>
            <input
              required
              type="text"
              value={newOrg}
              onChange={(e) => setNewOrg(e.target.value)}
              placeholder="e.g. Wellfound / Devfolio"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Type</label>
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as OpportunityType)}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
            >
              <option value="Internship">Internship</option>
              <option value="Hackathon">Hackathon</option>
              <option value="Entry Job">Entry Job</option>
              <option value="Course">Course</option>
            </select>
          </div>
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Target Date
            </label>
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Next Action
            </label>
            <input
              type="text"
              value={newNextAction}
              onChange={(e) => setNewNextAction(e.target.value)}
              placeholder="Attach live demo link"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>
          <div className="lg:col-span-1">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Log
            </button>
          </div>
        </form>

        {/* Data Grid */}
        {visibleApps.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-slate-200 rounded-lg space-y-2">
            <p className="text-sm font-medium text-slate-800">No entries in this view</p>
            <p className="text-xs text-slate-500">
              Log your first hackathon, course, or internship above, or add directly from the
              Opportunities tab.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Program / Role</th>
                  <th className="py-3 px-4">Platform / Org</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Target Date</th>
                  <th className="py-3 px-4">Next Action</th>
                  <th className="py-3 px-4 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {visibleApps.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-900">{row.title}</td>
                    <td className="py-3 px-4 text-slate-600">{row.organizationOrPlatform}</td>
                    <td className="py-3 px-4 text-slate-600">{row.type}</td>
                    <td className="py-3 px-4">
                      <select
                        aria-label={`Status for ${row.title}`}
                        value={row.status}
                        onChange={(e) =>
                          onUpdateApplicationStatus(row.id, e.target.value as ApplicationStatus)
                        }
                        className="px-2.5 py-1 text-xs font-medium bg-white border border-slate-300 rounded-md text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600 tabular-nums whitespace-nowrap">
                      {row.targetDate}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.nextAction}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteApplication(row.id)}
                        aria-label={`Remove ${row.title}`}
                        className="p-1.5 text-slate-400 hover:text-red-700 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
