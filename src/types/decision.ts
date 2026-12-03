export type AcademicStage =
  | 'post_10'
  | 'class_11_12'
  | 'college_early'
  | 'college_late';

export type DecisionCategory = 'stream' | 'career_track';

export type CriterionKey =
  | 'analyticalAffinity'
  | 'visualProductThinking'
  | 'buildingPersistence'
  | 'researchWritingDepth'
  | 'mathReadiness';

export type PriorityKey =
  | 'incomeSpeed'
  | 'optionFlexibility'
  | 'academicRigorTolerance'
  | 'marketDemand';

export interface StudentProfile {
  stage: AcademicStage;
  hasMathematics: boolean;
  weeklyHours: number; // 4 to 35 hrs/week
  affinities: Record<CriterionKey, number>; // 1 to 5 scale
  priorities: Record<PriorityKey, number>; // 1 to 5 weight
}

export interface RoadmapStep {
  id: string;
  phase: 1 | 2 | 3 | 4 | 5;
  phaseLabel: string;
  title: string;
  actionSummary: string;
  estimatedHours: number;
  masteryCriterion: string; // Concrete "Done when..." check
  recommendedResources: string[];
}

export interface ProjectBlueprint {
  id: string;
  tier: 'Starter' | 'Intermediate' | 'Capstone';
  title: string;
  problemStatement: string;
  stackOrTools: string[];
  deliverableProof: string;
  estimatedWeeks: number;
}

export interface PathwayOption {
  id: string;
  category: DecisionCategory;
  name: string;
  shortName: string;
  tagline: string;
  overview: string;
  requiresMathematics: boolean;
  // Ideal profile vector (1-5) used by the transparent MCDA engine
  idealAffinities: Record<CriterionKey, number>;
  // Structural metrics (1-5) multiplied by student priority weights
  structuralScores: Record<PriorityKey, number>;
  // Concrete comparison metrics
  studyFocus: string[];
  coreExamsOrCredentials: string[];
  doorsOpened: string[];
  doorsClosedOrTradeoff: string;
  timeToFirstInternshipMonths: number;
  entryRoles: string[];
  compensationBand: string;
  switchingFlexibility: 'High' | 'Moderate' | 'Focused';
  riskFactor: string;
  mitigationPlan: string;
  roadmapSteps: RoadmapStep[];
  projects: ProjectBlueprint[];
  recommendedHackathons: string[];
  internshipChannels: string[];
}

export interface RankedPathwayResult {
  pathway: PathwayOption;
  compositeScore: number; // 0-100 transparent weighted fit
  affinityMatchScore: number; // 0-100
  priorityAlignmentScore: number; // 0-100
  factorContributions: {
    label: string;
    scoreContribution: number;
    maxContribution: number;
    note: string;
  }[];
  prerequisiteAlerts: string[];
  projectedReadyWeeks: number;
}

export type OpportunityType = 'Course' | 'Hackathon' | 'Internship' | 'Entry Job';

export interface OpportunityItem {
  id: string;
  title: string;
  provider: string;
  type: OpportunityType;
  stages: AcademicStage[];
  pathwayIds: string[]; // 'all' or specific pathway IDs
  costOrStipend: string;
  mode: 'Remote' | 'In-Person' | 'Hybrid';
  cadence: string;
  eligibility: string;
  whyItMatters: string;
  actionStep: string;
  url: string;
  isCustom?: boolean;
}

export type ApplicationStatus =
  | 'Planned'
  | 'Applied'
  | 'Assessment'
  | 'Interview'
  | 'Offer / Selected'
  | 'Archived';

export interface ApplicationEntry {
  id: string;
  title: string;
  organizationOrPlatform: string;
  type: OpportunityType;
  status: ApplicationStatus;
  targetDate: string;
  nextAction: string;
}

export interface WeeklyAllocation {
  coreStudyPct: number;
  skillPracticePct: number;
  projectBuildingPct: number;
  applicationsOutreachPct: number;
}

export interface StepProgress {
  completed: boolean;
  evidenceNote: string;
}

export type ActiveSection =
  | 'diagnostic'
  | 'compare'
  | 'roadmap'
  | 'opportunities'
  | 'readiness';
