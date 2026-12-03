import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ExternalLink,
  Plus,
  Search,
  Check,
  X,
} from 'lucide-react';
import { STAGE_META } from '../data/knowledgeBase';
import {
  AcademicStage,
  OpportunityItem,
  OpportunityType,
  PathwayOption,
} from '../types/decision';

interface OpportunitiesViewProps {
  stage: AcademicStage;
  selectedPathway: PathwayOption;
  opportunities: OpportunityItem[];
  savedOpportunityIds: string[];
  trackedTitles: Set<string>;
  onToggleSave: (id: string) => void;
  onAddToTracker: (opp: OpportunityItem) => void;
  onAddCustomOpportunity: (opp: OpportunityItem) => void;
}

type TypeFilter = 'All' | OpportunityType | 'Saved';

export const OpportunitiesView: React.FC<OpportunitiesViewProps> = ({
  stage,
  selectedPathway,
  opportunities,
  savedOpportunityIds,
  trackedTitles,
  onToggleSave,
  onAddToTracker,
  onAddCustomOpportunity,
}) => {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');
  const [matchMode, setMatchMode] = useState<'matched' | 'all'>('matched');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Custom opportunity form state
  const [customTitle, setCustomTitle] = useState('');
  const [customProvider, setCustomProvider] = useState('');
  const [customType, setCustomType] = useState<OpportunityType>('Hackathon');
  const [customCost, setCustomCost] = useState('Free / Stipend');
  const [customMode, setCustomMode] = useState<'Remote' | 'In-Person' | 'Hybrid'>('Remote');
  const [customUrl, setCustomUrl] = useState('');
  const [customAction, setCustomAction] = useState('');

  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return opportunities.filter((item) => {
      if (typeFilter === 'Saved') {
        if (!savedOpportunityIds.includes(item.id)) return false;
      } else if (typeFilter !== 'All' && item.type !== typeFilter) {
        return false;
      }

      if (matchMode === 'matched' && !item.isCustom) {
        const stageMatch = item.stages.includes(stage);
        const pathMatch = item.pathwayIds.includes(selectedPathway.id);
        if (!stageMatch && !pathMatch) return false;
      }

      if (q) {
        const haystack = `${item.title} ${item.provider} ${item.whyItMatters} ${item.actionStep} ${item.eligibility}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    opportunities,
    typeFilter,
    savedOpportunityIds,
    matchMode,
    stage,
    selectedPathway.id,
    searchQuery,
  ]);

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customProvider.trim()) return;

    const cleanUrl = customUrl.trim().startsWith('http')
      ? customUrl.trim()
      : customUrl.trim()
        ? `https://${customUrl.trim()}`
        : '';

    const newItem: OpportunityItem = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim(),
      provider: customProvider.trim(),
      type: customType,
      stages: [stage],
      pathwayIds: [selectedPathway.id],
      costOrStipend: customCost.trim() || 'Not specified',
      mode: customMode,
      cadence: 'Custom Entry',
      eligibility: `Added for ${STAGE_META[stage].shortLabel}`,
      whyItMatters: 'Personal opportunity logged to keep all deadlines in one workspace.',
      actionStep:
        customAction.trim() || 'Review deadline, prepare required project link, and apply early.',
      url: cleanUrl,
      isCustom: true,
    };

    onAddCustomOpportunity(newItem);
    setCustomTitle('');
    setCustomProvider('');
    setCustomCost('Free / Stipend');
    setCustomUrl('');
    setCustomAction('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-8">
      {/* Unified Directory Header & Filters */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-blue-700">
              Unified Opportunity Index · {STAGE_META[stage].shortLabel} ·{' '}
              {selectedPathway.shortName}
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 [text-wrap:balance]">
              Courses, hackathons, internships, and entry jobs in one place.
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Every listing explains eligibility, why it matters at your current stage, and the
              exact first action to take before clicking through.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
          >
            {showAddForm ? (
              <>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                Close Form
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add Custom Opportunity
              </>
            )}
          </button>
        </div>

        {/* Custom Opportunity Form */}
        {showAddForm && (
          <form
            onSubmit={handleCreateCustom}
            className="pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Program / Role Title *
              </label>
              <input
                required
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g. Campus IEEE Hackathon"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Platform or Organization *
              </label>
              <input
                required
                type="text"
                value={customProvider}
                onChange={(e) => setCustomProvider(e.target.value)}
                placeholder="e.g. College Technical Council"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={customType}
                onChange={(e) => setCustomType(e.target.value as OpportunityType)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="Course">Course</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Internship">Internship</option>
                <option value="Entry Job">Entry Job</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Cost or Stipend
              </label>
              <input
                type="text"
                value={customCost}
                onChange={(e) => setCustomCost(e.target.value)}
                placeholder="Free / ₹15,000 stipend"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mode</label>
              <select
                value={customMode}
                onChange={(e) =>
                  setCustomMode(e.target.value as 'Remote' | 'In-Person' | 'Hybrid')
                }
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="In-Person">In-Person</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Reference URL (Optional)
              </label>
              <input
                type="text"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                First Action Step
              </label>
              <input
                type="text"
                value={customAction}
                onChange={(e) => setCustomAction(e.target.value)}
                placeholder="e.g. Register team by Friday and draft 1-page pitch"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-4 py-2 text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800 rounded-lg transition-colors"
              >
                Save to Directory
              </button>
            </div>
          </form>
        )}

        {/* Filter Controls Row */}
        <div className="pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['All', 'Course', 'Hackathon', 'Internship', 'Entry Job', 'Saved'] as TypeFilter[]).map(
              (tab) => {
                const active = typeFilter === tab;
                const label =
                  tab === 'All'
                    ? 'All Types'
                    : tab === 'Saved'
                      ? `Saved (${savedOpportunityIds.length})`
                      : `${tab}s`;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setTypeFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                );
              }
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Match vs All Toggle */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
              <button
                type="button"
                onClick={() => setMatchMode('matched')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  matchMode === 'matched'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Matched to My Path
              </button>
              <button
                type="button"
                onClick={() => setMatchMode('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  matchMode === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Entire Index
              </button>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[220px]">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword or platform..."
                aria-label="Filter opportunities"
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span className="font-mono tabular-nums">
          Showing {filteredOpportunities.length} verified{' '}
          {filteredOpportunities.length === 1 ? 'opportunity' : 'opportunities'}
        </span>
        {matchMode === 'matched' && (
          <button
            type="button"
            onClick={() => setMatchMode('all')}
            className="text-blue-700 hover:underline font-medium"
          >
            Expand to entire index
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredOpportunities.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <h2 className="font-display text-base font-semibold text-slate-900">
            No opportunities match your current filter combination
          </h2>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Try clearing your search query or switching from &ldquo;Matched to My Path&rdquo; to
            &ldquo;Entire Index&rdquo; to browse all stages and tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('All');
              setMatchMode('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-semibold bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
          >
            Reset Directory Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredOpportunities.map((item) => {
            const isSaved = savedOpportunityIds.includes(item.id);
            const isTracked = trackedTitles.has(item.title);
            const fitsExactPath = item.pathwayIds.includes(selectedPathway.id);

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-3">
                  {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.provider}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.mode}</span>
                    {fitsExactPath && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-emerald-700">Path Match</span>
                      </>
                    )}
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">{item.title}</h2>
                    <div className="text-xs font-mono text-slate-500 mt-1 tabular-nums">
                      {item.costOrStipend} · {item.cadence}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{item.whyItMatters}</p>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                    <div>
                      <span className="font-semibold text-slate-800">Eligibility: </span>
                      <span className="text-slate-600">{item.eligibility}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">How to start: </span>
                      <span className="text-slate-600">{item.actionStep}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                        isSaved
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                      {isSaved ? 'Saved' : 'Save'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToTracker(item)}
                      disabled={isTracked}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                        isTracked
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800 cursor-default'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {isTracked ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          In Tracker
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          Track Application
                        </>
                      )}
                    </button>
                  </div>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap py-1.5"
                    >
                      Visit Official Portal
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
