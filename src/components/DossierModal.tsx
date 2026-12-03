import React from 'react';
import { Download, Printer, X } from 'lucide-react';
import { STAGE_META } from '../data/knowledgeBase';
import {
  ApplicationEntry,
  OpportunityItem,
  PathwayOption,
  RankedPathwayResult,
  StepProgress,
  StudentProfile,
  WeeklyAllocation,
} from '../types/decision';

interface DossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  selectedPathway: PathwayOption;
  rankedMatch?: RankedPathwayResult;
  stepProgress: Record<string, StepProgress>;
  weeklyAllocation: WeeklyAllocation;
  savedOpportunities: OpportunityItem[];
  applications: ApplicationEntry[];
}

export const DossierModal: React.FC<DossierModalProps> = ({
  isOpen,
  onClose,
  profile,
  selectedPathway,
  rankedMatch,
  stepProgress,
  weeklyAllocation,
  savedOpportunities,
  applications,
}) => {
  if (!isOpen) return null;

  const handleDownloadMarkdown = () => {
    const lines: string[] = [
      `# Meridian Educational Decision Dossier`,
      ``,
      `- **Academic Stage:** ${STAGE_META[profile.stage].label}`,
      `- **Primary Pathway:** ${selectedPathway.name}`,
      `- **Weekly Time Budget:** ${profile.weeklyHours} hrs/week`,
      `- **Mathematics Included:** ${profile.hasMathematics ? 'Yes' : 'No'}`,
      rankedMatch ? `- **Diagnostic Fit Score:** ${rankedMatch.compositeScore}/100` : '',
      ``,
      `## Trade-Off & Opportunity Cost`,
      `- **Doors Opened:** ${selectedPathway.doorsOpened.join('; ')}`,
      `- **Trade-off / Closed:** ${selectedPathway.doorsClosedOrTradeoff}`,
      `- **Mitigation Plan:** ${selectedPathway.mitigationPlan}`,
      ``,
      `## Weekly Time Allocation (${profile.weeklyHours} hrs/wk)`,
      `- Core Academics / Study: ${weeklyAllocation.coreStudyPct}%`,
      `- Deliberate Skill Drills: ${weeklyAllocation.skillPracticePct}%`,
      `- Projects & Hackathons: ${weeklyAllocation.projectBuildingPct}%`,
      `- Applications & Outreach: ${weeklyAllocation.applicationsOutreachPct}%`,
      ``,
      `## Step-by-Step Roadmap`,
      ...selectedPathway.roadmapSteps.map((s) => {
        const done = stepProgress[s.id]?.completed ? 'x' : ' ';
        const note = stepProgress[s.id]?.evidenceNote?.trim();
        return `- [${done}] **0${s.phase}. ${s.phaseLabel} — ${s.title}** (~${s.estimatedHours}h)\n  - Mastery Gate: ${s.masteryCriterion}${note ? `\n  - Proof Note: ${note}` : ''}`;
      }),
      ``,
      `## Three Proof-of-Work Projects`,
      ...selectedPathway.projects.map(
        (p) => `- **${p.tier}: ${p.title}** (${p.estimatedWeeks} wks) — ${p.deliverableProof}`
      ),
      ``,
      `## Saved Opportunities (${savedOpportunities.length})`,
      ...(savedOpportunities.length
        ? savedOpportunities.map(
            (o) => `- [${o.type}] ${o.title} (${o.provider}) — ${o.actionStep}`
          )
        : ['- None saved yet.']),
      ``,
      `## Active Pipeline (${applications.length})`,
      ...(applications.length
        ? applications.map(
            (a) =>
              `- [${a.status}] ${a.title} @ ${a.organizationOrPlatform} (Target: ${a.targetDate}) — ${a.nextAction}`
          )
        : ['- No applications logged yet.']),
    ];

    const blob = new Blob([lines.filter(Boolean).join('\n')], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `meridian-plan-${selectedPathway.id}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 no-print">
          <div>
            <h2 id="dossier-title" className="font-display text-lg font-bold text-slate-900">
              Student Decision & Execution Dossier
            </h2>
            <p className="text-xs text-slate-500">
              Shareable summary for parents, mentors, or personal weekly reviews
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download .md
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dossier modal"
              className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs leading-relaxed">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-slate-200">
            <div>
              <div className="text-slate-500">Current Stage</div>
              <div className="font-semibold text-slate-900 mt-0.5">
                {STAGE_META[profile.stage].shortLabel}
              </div>
            </div>
            <div>
              <div className="text-slate-500">Committed Path</div>
              <div className="font-semibold text-slate-900 mt-0.5">
                {selectedPathway.shortName}
              </div>
            </div>
            <div>
              <div className="text-slate-500">Study Bandwidth</div>
              <div className="font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                {profile.weeklyHours} hrs/wk
              </div>
            </div>
            <div>
              <div className="text-slate-500">Math Included</div>
              <div className="font-semibold text-slate-900 mt-0.5">
                {profile.hasMathematics ? 'Yes' : 'No'}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Why This Path & Key Trade-Off
            </h3>
            <p className="text-slate-600">{selectedPathway.overview}</p>
            <p className="text-slate-700">
              <span className="font-semibold text-slate-900">Opportunity Cost: </span>
              {selectedPathway.doorsClosedOrTradeoff}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-100">
            <h3 className="font-display text-sm font-bold text-slate-900">
              5-Phase Milestone Checklist
            </h3>
            <ul className="space-y-2">
              {selectedPathway.roadmapSteps.map((s) => {
                const done = stepProgress[s.id]?.completed;
                return (
                  <li
                    key={s.id}
                    className="flex items-start justify-between gap-4 py-1.5 border-b border-slate-100 last:border-b-0"
                  >
                    <div>
                      <span className="font-mono font-semibold text-blue-700 mr-2">
                        0{s.phase}.
                      </span>
                      <span className="font-semibold text-slate-900">{s.title}</span>
                      <div className="text-slate-500 mt-0.5">{s.masteryCriterion}</div>
                    </div>
                    <span
                      className={`font-mono shrink-0 ${
                        done ? 'text-emerald-700 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {done ? 'Done' : `${s.estimatedHours}h`}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-100">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Target Opportunities & Pipeline ({applications.length} tracked ·{' '}
              {savedOpportunities.length} saved)
            </h3>
            {applications.length === 0 ? (
              <p className="text-slate-500">No applications logged yet.</p>
            ) : (
              <ul className="space-y-1.5">
                {applications.map((a) => (
                  <li key={a.id} className="text-slate-700">
                    <span className="font-mono font-semibold text-slate-900">[{a.status}]</span>{' '}
                    {a.title} · {a.organizationOrPlatform} ({a.targetDate})
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
