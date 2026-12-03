/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { DiagnosticView } from './components/DiagnosticView';
import { Header } from './components/Header';

const CompareView = lazy(() =>
  import('./components/CompareView').then((m) => ({ default: m.CompareView }))
);
const RoadmapView = lazy(() =>
  import('./components/RoadmapView').then((m) => ({ default: m.RoadmapView }))
);
const OpportunitiesView = lazy(() =>
  import('./components/OpportunitiesView').then((m) => ({
    default: m.OpportunitiesView,
  }))
);
const ReadinessView = lazy(() =>
  import('./components/ReadinessView').then((m) => ({ default: m.ReadinessView }))
);
const DossierModal = lazy(() =>
  import('./components/DossierModal').then((m) => ({ default: m.DossierModal }))
);
import {
  DEFAULT_APPLICATIONS,
  OPPORTUNITIES,
  PATHWAYS,
  STAGE_META,
} from './data/knowledgeBase';
import {
  ActiveSection,
  ApplicationEntry,
  ApplicationStatus,
  OpportunityItem,
  StepProgress,
  StudentProfile,
  WeeklyAllocation,
} from './types/decision';
import { evaluatePathways, getPathwayById } from './utils/decisionEngine';

const STORAGE_KEY = 'meridian_decision_workspace_v1';

const DEFAULT_PROFILE: StudentProfile = {
  stage: 'college_early',
  hasMathematics: true,
  weeklyHours: 14,
  affinities: {
    analyticalAffinity: 4,
    visualProductThinking: 3,
    buildingPersistence: 4,
    researchWritingDepth: 3,
    mathReadiness: 4,
  },
  priorities: {
    incomeSpeed: 4,
    optionFlexibility: 4,
    academicRigorTolerance: 3,
    marketDemand: 5,
  },
};

const DEFAULT_ALLOCATION: WeeklyAllocation = {
  coreStudyPct: 30,
  skillPracticePct: 25,
  projectBuildingPct: 30,
  applicationsOutreachPct: 15,
};

interface PersistedWorkspace {
  profile: StudentProfile;
  selectedPathwayId: string;
  stepProgress: Record<string, StepProgress>;
  savedOpportunityIds: string[];
  customOpportunities: OpportunityItem[];
  applications: ApplicationEntry[];
  weeklyAllocation: WeeklyAllocation;
}

function loadWorkspace(): PersistedWorkspace | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedWorkspace;
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadWorkspace(), []);

  const [activeSection, setActiveSection] = useState<ActiveSection>('diagnostic');
  const [profile, setProfile] = useState<StudentProfile>(
    saved?.profile ?? DEFAULT_PROFILE
  );
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(
    saved?.selectedPathwayId ?? 'track-swe'
  );
  const [stepProgress, setStepProgress] = useState<Record<string, StepProgress>>(
    saved?.stepProgress ?? {}
  );
  const [savedOpportunityIds, setSavedOpportunityIds] = useState<string[]>(
    saved?.savedOpportunityIds ?? ['opp-cs50', 'opp-mlh', 'opp-wellfound']
  );
  const [customOpportunities, setCustomOpportunities] = useState<OpportunityItem[]>(
    saved?.customOpportunities ?? []
  );
  const [applications, setApplications] = useState<ApplicationEntry[]>(
    saved?.applications ?? DEFAULT_APPLICATIONS
  );
  const [weeklyAllocation, setWeeklyAllocation] = useState<WeeklyAllocation>(
    saved?.weeklyAllocation ?? DEFAULT_ALLOCATION
  );
  const [dossierOpen, setDossierOpen] = useState(false);

  // Persist workspace automatically
  useEffect(() => {
    try {
      const payload: PersistedWorkspace = {
        profile,
        selectedPathwayId,
        stepProgress,
        savedOpportunityIds,
        customOpportunities,
        applications,
        weeklyAllocation,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [
    profile,
    selectedPathwayId,
    stepProgress,
    savedOpportunityIds,
    customOpportunities,
    applications,
    weeklyAllocation,
  ]);

  const rankedResults = useMemo(() => evaluatePathways(profile), [profile]);

  // Keep active pathway aligned to stage scope when stage switches between school & college
  const currentScope = STAGE_META[profile.stage].decisionScope;
  const resolvedPathway = useMemo(() => {
    const found = getPathwayById(selectedPathwayId);
    if (found && found.category === currentScope) {
      return found;
    }
    return rankedResults[0]?.pathway ?? PATHWAYS[0];
  }, [selectedPathwayId, currentScope, rankedResults]);

  const handleUpdateProfile = (updater: (prev: StudentProfile) => StudentProfile) => {
    setProfile((prev) => {
      const next = updater(prev);
      const prevScope = STAGE_META[prev.stage].decisionScope;
      const nextScope = STAGE_META[next.stage].decisionScope;
      if (prevScope !== nextScope) {
        const nextTop = evaluatePathways(next)[0]?.pathway.id;
        if (nextTop) setSelectedPathwayId(nextTop);
      }
      return next;
    });
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    setSelectedPathwayId('track-swe');
    setWeeklyAllocation(DEFAULT_ALLOCATION);
  };

  const handleToggleStep = (stepId: string) => {
    setStepProgress((prev) => {
      const current = prev[stepId] ?? { completed: false, evidenceNote: '' };
      return {
        ...prev,
        [stepId]: { ...current, completed: !current.completed },
      };
    });
  };

  const handleUpdateEvidence = (stepId: string, note: string) => {
    setStepProgress((prev) => {
      const current = prev[stepId] ?? { completed: false, evidenceNote: '' };
      return {
        ...prev,
        [stepId]: { ...current, evidenceNote: note },
      };
    });
  };

  const handleToggleSaveOpportunity = (id: string) => {
    setSavedOpportunityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToTracker = (opp: OpportunityItem) => {
    setApplications((prev) => {
      if (prev.some((a) => a.title === opp.title)) return prev;
      const next: ApplicationEntry = {
        id: `app-${Date.now()}`,
        title: opp.title,
        organizationOrPlatform: opp.provider,
        type: opp.type,
        status: 'Planned',
        targetDate: '2027-01-31',
        nextAction: opp.actionStep,
      };
      return [next, ...prev];
    });
  };

  const handleAddCustomOpportunity = (opp: OpportunityItem) => {
    setCustomOpportunities((prev) => [opp, ...prev]);
    setSavedOpportunityIds((prev) => [opp.id, ...prev]);
  };

  const handleAddApplication = (entry: ApplicationEntry) => {
    setApplications((prev) => [entry, ...prev]);
  };

  const handleUpdateApplicationStatus = (id: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row))
    );
  };

  const handleDeleteApplication = (id: string) => {
    setApplications((prev) => prev.filter((row) => row.id !== id));
  };

  const allOpportunities = useMemo(
    () => [...customOpportunities, ...OPPORTUNITIES],
    [customOpportunities]
  );

  const savedOpportunities = useMemo(
    () => allOpportunities.filter((o) => savedOpportunityIds.includes(o.id)),
    [allOpportunities, savedOpportunityIds]
  );

  const trackedTitles = useMemo(
    () => new Set(applications.map((a) => a.title)),
    [applications]
  );

  const matchedRanking = rankedResults.find(
    (r) => r.pathway.id === resolvedPathway.id
  );

  const completedMilestoneCount = resolvedPathway.roadmapSteps.filter(
    (s) => stepProgress[s.id]?.completed
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenDossier={() => setDossierOpen(true)}
      />

      {/* Quiet Workspace Context Strip */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-900">
              {STAGE_META[profile.stage].shortLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Primary Path:{' '}
              <strong className="font-semibold text-slate-900">
                {resolvedPathway.shortName}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {completedMilestoneCount}/{resolvedPathway.roadmapSteps.length} milestones
              verified
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSection('diagnostic')}
              className="text-blue-700 hover:underline font-medium whitespace-nowrap"
            >
              Recalibrate Stage
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('roadmap')}
              className="text-slate-700 hover:text-slate-900 hover:underline font-medium whitespace-nowrap"
            >
              Jump to Roadmap
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense
          fallback={
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-xs text-slate-500">
              Loading module...
            </div>
          }
        >
          {activeSection === 'diagnostic' && (
            <DiagnosticView
              profile={profile}
              rankedResults={rankedResults}
              selectedPathwayId={resolvedPathway.id}
              onUpdateProfile={handleUpdateProfile}
              onResetProfile={handleResetProfile}
              onSelectPathway={(id) => setSelectedPathwayId(id)}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'compare' && (
            <CompareView
              initialCategory={currentScope}
              selectedPathwayId={resolvedPathway.id}
              defaultWeeklyHours={profile.weeklyHours}
              defaultHasMath={profile.hasMathematics}
              onSelectPathway={(id) => setSelectedPathwayId(id)}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'roadmap' && (
            <RoadmapView
              profile={profile}
              selectedPathway={resolvedPathway}
              stepProgress={stepProgress}
              onSelectPathway={(id) => setSelectedPathwayId(id)}
              onToggleStep={handleToggleStep}
              onUpdateEvidence={handleUpdateEvidence}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'opportunities' && (
            <OpportunitiesView
              stage={profile.stage}
              selectedPathway={resolvedPathway}
              opportunities={allOpportunities}
              savedOpportunityIds={savedOpportunityIds}
              trackedTitles={trackedTitles}
              onToggleSave={handleToggleSaveOpportunity}
              onAddToTracker={handleAddToTracker}
              onAddCustomOpportunity={handleAddCustomOpportunity}
            />
          )}

          {activeSection === 'readiness' && (
            <ReadinessView
              profile={profile}
              selectedPathway={resolvedPathway}
              stepProgress={stepProgress}
              weeklyAllocation={weeklyAllocation}
              applications={applications}
              savedOpportunitiesCount={savedOpportunityIds.length}
              onUpdateAllocation={setWeeklyAllocation}
              onAddApplication={handleAddApplication}
              onUpdateApplicationStatus={handleUpdateApplicationStatus}
              onDeleteApplication={handleDeleteApplication}
              onOpenDossier={() => setDossierOpen(true)}
            />
          )}
        </Suspense>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Meridian · Structured Educational & Career Decision Support · Progress saved locally
            in your browser
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setDossierOpen(true)}
              className="hover:text-slate-900 hover:underline"
            >
              Export Decision Dossier
            </button>
            <button
              type="button"
              onClick={() => {
                window.localStorage.removeItem(STORAGE_KEY);
                handleResetProfile();
                setStepProgress({});
                setApplications(DEFAULT_APPLICATIONS);
                setCustomOpportunities([]);
                setSavedOpportunityIds(['opp-cs50', 'opp-mlh', 'opp-wellfound']);
              }}
              className="hover:text-slate-900 hover:underline"
            >
              Clear Saved Data
            </button>
          </div>
        </div>
      </footer>

      {dossierOpen && (
        <Suspense fallback={null}>
          <DossierModal
            isOpen={dossierOpen}
            onClose={() => setDossierOpen(false)}
            profile={profile}
            selectedPathway={resolvedPathway}
            rankedMatch={matchedRanking}
            stepProgress={stepProgress}
            weeklyAllocation={weeklyAllocation}
            savedOpportunities={savedOpportunities}
            applications={applications}
          />
        </Suspense>
      )}
    </div>
  );
}
