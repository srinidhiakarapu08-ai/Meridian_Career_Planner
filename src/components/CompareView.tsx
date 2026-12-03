import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, ArrowRight } from 'lucide-react';
import { PATHWAYS } from '../data/knowledgeBase';
import { ActiveSection, DecisionCategory } from '../types/decision';

interface CompareViewProps {
  initialCategory: DecisionCategory;
  selectedPathwayId: string;
  defaultWeeklyHours: number;
  defaultHasMath: boolean;
  onSelectPathway: (pathwayId: string) => void;
  onNavigate: (section: ActiveSection) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  initialCategory,
  selectedPathwayId,
  defaultWeeklyHours,
  defaultHasMath,
  onSelectPathway,
  onNavigate,
}) => {
  const [category, setCategory] = useState<DecisionCategory>(initialCategory);
  const [simHasMath, setSimHasMath] = useState<boolean>(defaultHasMath);
  const [simWeeklyHours, setSimWeeklyHours] = useState<number>(defaultWeeklyHours);

  const candidates = useMemo(
    () => PATHWAYS.filter((p) => p.category === category),
    [category]
  );

  const [comparedIds, setComparedIds] = useState<string[]>(() =>
    PATHWAYS.filter((p) => p.category === initialCategory)
      .slice(0, 3)
      .map((p) => p.id)
  );

  const handleCategoryChange = (next: DecisionCategory) => {
    setCategory(next);
    const nextCandidates = PATHWAYS.filter((p) => p.category === next);
    setComparedIds(nextCandidates.slice(0, 3).map((p) => p.id));
  };

  const toggleComparedId = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev; // keep at least 2 columns for meaningful comparison
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedPathways = candidates.filter((p) => comparedIds.includes(p.id));

  return (
    <div className="space-y-8">
      {/* Header & Category Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-blue-700">
              Trade-off & Eligibility Matrix
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 [text-wrap:balance]">
              Compare options side by side before committing.
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Every educational choice opens certain doors and closes others. Select 2 or 3 paths
              below and test how Mathematics eligibility and weekly study hours change your timeline.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
            <button
              type="button"
              onClick={() => handleCategoryChange('stream')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                category === 'stream'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Class 10–12 Streams
            </button>
            <button
              type="button"
              onClick={() => handleCategoryChange('career_track')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                category === 'career_track'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              College Career Tracks
            </button>
          </div>
        </div>

        {/* Interactive What-If Simulator Controls */}
        <div className="pt-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-2">
            <span className="block text-xs font-semibold text-slate-800">
              Select 2–3 paths to compare ({comparedPathways.length}/3 active)
            </span>
            <div className="flex flex-wrap gap-2">
              {candidates.map((item) => {
                const active = comparedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleComparedId(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col sm:flex-row sm:items-center justify-end gap-4 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-700 whitespace-nowrap">
                Math in 11–12:
              </span>
              <div className="flex items-center gap-1 p-0.5 bg-slate-200/70 rounded-md">
                <button
                  type="button"
                  onClick={() => setSimHasMath(true)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                    simHasMath ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setSimHasMath(false)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                    !simHasMath ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            <div className="flex-1 min-w-[140px] space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-700 font-medium">Pace:</span>
                <span className="font-mono font-semibold text-blue-700 tabular-nums">
                  {simWeeklyHours} hrs/wk
                </span>
              </div>
              <input
                aria-label="Simulated weekly hours"
                type="range"
                min={4}
                max={30}
                value={simWeeklyHours}
                onChange={(e) => setSimWeeklyHours(Number(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="py-4 px-5 text-xs font-semibold text-slate-600 w-48 align-top">
                  Decision Dimension
                </th>
                {comparedPathways.map((p) => {
                  const isLocked = p.id === selectedPathwayId;
                  return (
                    <th key={p.id} className="py-4 px-5 align-top border-l border-slate-200">
                      <div className="space-y-1">
                        <div className="text-xs font-mono text-slate-500">
                          {p.switchingFlexibility} Flexibility
                          {isLocked ? ' · Active Path' : ''}
                        </div>
                        <div className="font-display text-base font-bold text-slate-900">
                          {p.shortName}
                        </div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs leading-relaxed">
              {/* Row 1: Eligibility under simulated math */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  Simulated Eligibility
                </td>
                {comparedPathways.map((p) => {
                  const blocked = p.requiresMathematics && !simHasMath;
                  return (
                    <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200">
                      {blocked ? (
                        <div className="flex items-start gap-2 text-amber-800 font-medium">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>
                            Math prerequisite missing — requires bridge math or retaining Class 11–12
                            Math.
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-start gap-2 text-emerald-800 font-medium">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>Eligible under current simulation parameters.</span>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Row 2: Total Roadmap Effort & Simulated Weeks */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  Roadmap Effort & Duration
                </td>
                {comparedPathways.map((p) => {
                  const totalHours = p.roadmapSteps.reduce((sum, s) => sum + s.estimatedHours, 0);
                  const weeks = Math.ceil(totalHours / Math.max(4, simWeeklyHours));
                  return (
                    <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200">
                      <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {totalHours} hrs total · {weeks} weeks
                      </div>
                      <div className="text-slate-500 mt-0.5">
                        At {simWeeklyHours} hrs/wk · ~{p.timeToFirstInternshipMonths} mos to first
                        internship stage
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Row 3: Core Study Focus */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  What You Must Study
                </td>
                {comparedPathways.map((p) => (
                  <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200 text-slate-700">
                    <ul className="space-y-1.5">
                      {p.studyFocus.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Row 4: Key Exams / Evaluation Method */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  How You Are Evaluated
                </td>
                {comparedPathways.map((p) => (
                  <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200 text-slate-700">
                    <ul className="space-y-1.5">
                      {p.coreExamsOrCredentials.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Row 5: Doors Opened */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  Doors Opened
                </td>
                {comparedPathways.map((p) => (
                  <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200 text-slate-700">
                    <ul className="space-y-1.5">
                      {p.doorsOpened.map((door) => (
                        <li key={door}>— {door}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Row 6: Opportunity Cost / Doors Closed */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  What You Give Up (Trade-off)
                </td>
                {comparedPathways.map((p) => (
                  <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200 text-slate-700">
                    {p.doorsClosedOrTradeoff}
                  </td>
                ))}
              </tr>

              {/* Row 7: Primary Failure Mode & Mitigation */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  Common Trap & Safeguard
                </td>
                {comparedPathways.map((p) => (
                  <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200 text-slate-700 space-y-1.5">
                    <p>
                      <span className="font-semibold text-slate-900">Trap: </span>
                      {p.riskFactor}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Safeguard: </span>
                      {p.mitigationPlan}
                    </p>
                  </td>
                ))}
              </tr>

              {/* Row 8: Entry Roles & Action */}
              <tr>
                <td className="py-4 px-5 font-semibold text-slate-800 align-top bg-slate-50/40">
                  Commit & Start
                </td>
                {comparedPathways.map((p) => {
                  const isLocked = p.id === selectedPathwayId;
                  return (
                    <td key={p.id} className="py-4 px-5 align-top border-l border-slate-200 space-y-3">
                      <div className="text-slate-600">
                        <span className="font-semibold text-slate-800 block mb-0.5">
                          Target Roles / Outcomes:
                        </span>
                        {p.entryRoles.join(' · ')}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPathway(p.id);
                          onNavigate('roadmap');
                        }}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                          isLocked
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                            : 'bg-blue-700 text-white hover:bg-blue-800'
                        }`}
                      >
                        {isLocked ? 'View Active Roadmap' : 'Choose This Path'}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
