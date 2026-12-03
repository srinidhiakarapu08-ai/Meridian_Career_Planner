import { CRITERION_LABELS, PATHWAYS, PRIORITY_LABELS, STAGE_META } from '../data/knowledgeBase';
import {
  CriterionKey,
  PathwayOption,
  PriorityKey,
  RankedPathwayResult,
  StudentProfile,
  WeeklyAllocation,
} from '../types/decision';

/**
 * Transparent Multi-Criteria Decision Analysis (MCDA) Engine.
 * Evaluates pathways strictly within the student's current decision scope
 * (Stream selection for Class 10/12; Career Track for College/Grad)
 * and produces explicit factor contributions with zero hidden magic.
 */
export function evaluatePathways(profile: StudentProfile): RankedPathwayResult[] {
  const scope = STAGE_META[profile.stage].decisionScope;
  const candidates = PATHWAYS.filter((p) => p.category === scope);

  const criteriaKeys = Object.keys(CRITERION_LABELS) as CriterionKey[];
  const priorityKeys = Object.keys(PRIORITY_LABELS) as PriorityKey[];

  const totalPriorityWeight = priorityKeys.reduce(
    (sum, k) => sum + Math.max(1, profile.priorities[k]),
    0
  );

  const results: RankedPathwayResult[] = candidates.map((pathway) => {
    const factorContributions: RankedPathwayResult['factorContributions'] = [];

    // 1. Affinity Fit (60% of total score): evaluates how well student's natural strengths align
    // with the pathway's demands without penalizing if student exceeds ideal.
    let affinitySum = 0;
    const maxPerCriterion = 12; // 5 * 12 = 60

    criteriaKeys.forEach((key) => {
      const studentVal = profile.affinities[key];
      const idealVal = pathway.idealAffinities[key];
      const diff = idealVal - studentVal;

      // Full points if student meets or exceeds demand; smooth penalty if below demand
      let ratio = 1;
      let note = 'Meets or exceeds demand';
      if (diff > 0) {
        ratio = Math.max(0.15, 1 - diff * 0.24);
        note = `Gap of ${diff} pt${diff > 1 ? 's' : ''} vs typical demand (${idealVal}/5)`;
      } else if (diff < 0) {
        ratio = 0.96;
        note = `Surplus strength (+${Math.abs(diff)} above baseline)`;
      }

      const contribution = Math.round(ratio * maxPerCriterion * 10) / 10;
      affinitySum += contribution;

      factorContributions.push({
        label: CRITERION_LABELS[key].label,
        scoreContribution: contribution,
        maxContribution: maxPerCriterion,
        note,
      });
    });

    // 2. Priority Alignment (40% of total score): weighted by student's explicit preferences
    let priorityWeightedSum = 0;
    priorityKeys.forEach((pKey) => {
      const weight = Math.max(1, profile.priorities[pKey]);
      const pathwayRating = pathway.structuralScores[pKey]; // 1..5
      priorityWeightedSum += (pathwayRating / 5) * weight;
    });
    const priorityScore = (priorityWeightedSum / totalPriorityWeight) * 40;

    // 3. Hard Prerequisite Adjustments & Alerts
    const prerequisiteAlerts: string[] = [];
    let penalty = 0;

    if (pathway.requiresMathematics && !profile.hasMathematics) {
      penalty += 18;
      prerequisiteAlerts.push(
        'Prerequisite gap: This pathway normally requires Core/Applied Mathematics. You must retain or bridge Math first.'
      );
    }

    if (pathway.structuralScores.academicRigorTolerance >= 5 && profile.weeklyHours < 10) {
      penalty += 8;
      prerequisiteAlerts.push(
        `Time bandwidth alert: ${profile.weeklyHours} hrs/wk is below the ~12+ hrs/wk typically needed for this track’s rigor.`
      );
    }

    if (
      profile.stage === 'college_late' &&
      pathway.timeToFirstInternshipMonths >= 8 &&
      profile.priorities.incomeSpeed >= 4
    ) {
      prerequisiteAlerts.push(
        'Timeline note: This track typically takes 7–8+ months of focused building before first internship readiness.'
      );
    }

    const totalRoadmapHours = pathway.roadmapSteps.reduce(
      (acc, s) => acc + s.estimatedHours,
      0
    );
    const effectiveHoursPerWeek = Math.max(4, profile.weeklyHours);
    const projectedReadyWeeks = Math.ceil(totalRoadmapHours / effectiveHoursPerWeek);

    const rawComposite = Math.max(
      12,
      Math.min(98, Math.round(affinitySum + priorityScore - penalty))
    );

    return {
      pathway,
      compositeScore: rawComposite,
      affinityMatchScore: Math.round((affinitySum / 60) * 100),
      priorityAlignmentScore: Math.round((priorityScore / 40) * 100),
      factorContributions,
      prerequisiteAlerts,
      projectedReadyWeeks,
    };
  });

  return results.sort((a, b) => b.compositeScore - a.compositeScore);
}

export function getPathwayById(id: string): PathwayOption | undefined {
  return PATHWAYS.find((p) => p.id === id);
}

export function evaluateWeeklyAllocation(
  alloc: WeeklyAllocation,
  stage: StudentProfile['stage']
): {
  status: 'Balanced' | 'Caution' | 'Imbalanced';
  headline: string;
  guidance: string;
} {
  const isSchool = stage === 'post_10' || stage === 'class_11_12';

  if (isSchool) {
    if (alloc.coreStudyPct < 50) {
      return {
        status: 'Imbalanced',
        headline: 'Board & core academics under-allocated',
        guidance:
          'In Class 10–12, keep at least 55–65% of weekly hours on core syllabus mastery so college eligibility thresholds stay protected.',
      };
    }
    if (alloc.projectBuildingPct + alloc.skillPracticePct < 15) {
      return {
        status: 'Caution',
        headline: 'Zero practical exploration',
        guidance:
          'Reserve 15–25% of your weekly budget for practical projects or skills so your stream choice is tested in reality, not just theory.',
      };
    }
    return {
      status: 'Balanced',
      headline: 'Healthy school foundation + exploration split',
      guidance:
        'Protects board/entrance exam grades while steadily compounding real projects before college starts.',
    };
  }

  // College stages
  if (alloc.coreStudyPct + alloc.skillPracticePct > 75 && alloc.projectBuildingPct < 20) {
    return {
      status: 'Imbalanced',
      headline: 'High risk of tutorial dependency',
      guidance:
        'Spending over 75% on passive study without at least 25–35% on building real projects leaves nothing verifiable for recruiters.',
    };
  }
  if (stage === 'college_late' && alloc.applicationsOutreachPct < 15) {
    return {
      status: 'Caution',
      headline: 'Low application & outreach velocity',
      guidance:
        'In Year 3–4 or job search, allocate 15–25% of your week to targeted applications, referrals, and mock interviews.',
    };
  }
  if (alloc.projectBuildingPct < 20) {
    return {
      status: 'Caution',
      headline: 'Increase hands-on project time',
      guidance:
        'Aim for at least 30% of weekly hours building or shipping projects to convert concepts into portfolio proof.',
    };
  }
  return {
    status: 'Balanced',
    headline: 'Execution-ready weekly split',
    guidance:
      'Good balance across conceptual mastery, hands-on projects, and outward market visibility.',
  };
}
