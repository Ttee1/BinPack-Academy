import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadPersonalReadinessExcel } from '../../lib/downloadHelpers';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Save,
  HelpCircle,
  FileSpreadsheet,
  ArrowRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

interface DiagnosticQuestion {
  id: number;
  category: 'people' | 'process' | 'technology';
  categoryLabel: string;
  statement: string;
  lowScoreRisk: string;
}

const QUESTIONS: DiagnosticQuestion[] = [
  // People
  {
    id: 1,
    category: 'people',
    categoryLabel: 'People',
    statement: 'I know who the direct users, indirect stakeholders, decision-makers, and financiers are for this project.',
    lowScoreRisk: 'Stakeholder map is incomplete. Direct users or funders will be blindsided during launch.'
  },
  {
    id: 2,
    category: 'people',
    categoryLabel: 'People',
    statement: 'I have spoken to at least one person who will be directly affected, not just the person commissioning the work.',
    lowScoreRisk: 'Frontline realities have been missed. Intervention is built on management assumptions rather than lived user workflow.'
  },
  {
    id: 3,
    category: 'people',
    categoryLabel: 'People',
    statement: 'I can name who loses out or is inconvenienced if this project goes ahead as currently planned.',
    lowScoreRisk: 'Hidden resistance risk. The parties who bear friction or lost earnings have not been accounted for.'
  },
  // Process
  {
    id: 4,
    category: 'process',
    categoryLabel: 'Process',
    statement: 'There is a clear, named person accountable for each key decision in this project.',
    lowScoreRisk: 'Principle 1 Violation: Accountability is implied or shared rather than named. Decisions will stall.'
  },
  {
    id: 5,
    category: 'process',
    categoryLabel: 'Process',
    statement: 'I have a policy, SOP, or process document I can point to — this isn\'t relying on informal understanding.',
    lowScoreRisk: 'Institutional vulnerability. When key individuals rotate or take leave, the intervention will collapse.'
  },
  {
    id: 6,
    category: 'process',
    categoryLabel: 'Process',
    statement: 'I know what happens, and who is informed, when something goes wrong during rollout.',
    lowScoreRisk: 'No operational failure protocol. Bottlenecks will compound into total project stoppage.'
  },
  // Technology
  {
    id: 7,
    category: 'technology',
    categoryLabel: 'Technology',
    statement: 'Any system, app, or technology in this project is being introduced after people and process groundwork, not before.',
    lowScoreRisk: 'Core ZWL Equation Violation: Technology is landing on unprepared ground. High probability of abandonment.'
  },
  {
    id: 8,
    category: 'technology',
    categoryLabel: 'Technology',
    statement: 'I have a monitoring or feedback mechanism planned, not just a launch date.',
    lowScoreRisk: 'No feedback loop. Post-launch adoption leakage cannot be detected or corrected.'
  },
  {
    id: 9,
    category: 'technology',
    categoryLabel: 'Technology',
    statement: 'I can point to a verifiable evidence source (not just assertion) that supports the need for this project.',
    lowScoreRisk: 'Principle 2 Violation: Project ask is unanchored. Funder will treat change management as unnecessary soft cost.'
  }
];

export const PersonalReadinessDiagnosticTool: React.FC = () => {
  const { showToast } = useApp();

  const [projectName, setProjectName] = useState('Municipal Material Recovery Hub Pilot');
  const [assessmentDate, setAssessmentDate] = useState(new Date().toISOString().split('T')[0]);
  const [ratings, setRatings] = useState<Record<number, number>>({
    1: 4,
    2: 2,
    3: 1,
    4: 3,
    5: 2,
    6: 2,
    7: 1,
    8: 4,
    9: 5
  });

  const handleRate = (id: number, score: number) => {
    setRatings((prev) => ({ ...prev, [id]: score }));
  };

  // Scores by category
  const peopleScore = (ratings[1] || 0) + (ratings[2] || 0) + (ratings[3] || 0);
  const processScore = (ratings[4] || 0) + (ratings[5] || 0) + (ratings[6] || 0);
  const technologyScore = (ratings[7] || 0) + (ratings[8] || 0) + (ratings[9] || 0);
  const totalScore = peopleScore + processScore + technologyScore;

  // Extract statements scoring 2 or below as "My Risk List"
  const lowScoringStatements = QUESTIONS.filter((q) => (ratings[q.id] || 0) <= 2);

  const handleExport = () => {
    downloadPersonalReadinessExcel();
    showToast(
      'Diagnostic Exported',
      `Diagnostic for "${projectName}" exported as Toolkit Item 2 (.xlsx). Carry your risk list to Module 2.`,
      'success'
    );
  };

  const handleSave = () => {
    showToast(
      'Deliverable Saved',
      'Your Personal Readiness Diagnostic is saved to your certification portfolio.',
      'success'
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8 shadow-xs animate-in fade-in duration-200">
      
      {/* Header & Meta */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-emerald-100 text-emerald-900 text-[10px] font-mono font-bold px-2 py-0.5">
              TOOLKIT ITEM 2
            </span>
            <span className="text-xs font-bold text-slate-500">
              Personal Readiness Diagnostic
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
            PROJECT READINESS & TRANSFORMATION RISK DIAGNOSTIC
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Score your intervention across People, Process, and Technology. 
            Statements scoring 2 or below automatically populate your <strong>Module 2 Risk List</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-emerald-700" />
            <span>Export Excel (.xlsx)</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-xs"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Deliverable</span>
          </button>
        </div>
      </div>

      {/* Project Meta Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 p-4 rounded-2xl">
        <div className="space-y-1">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Project / Intervention Name:
          </label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
            placeholder="e.g., Municipal Waste Buyback Center"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Assessment Date:
          </label>
          <input
            type="date"
            value={assessmentDate}
            onChange={(e) => setAssessmentDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Real-Time Live Score Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 text-center shadow-2xs">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">People Groundwork</span>
          <span className="font-mono text-xl font-black text-slate-900">{peopleScore} <span className="text-xs text-slate-400 font-normal">/ 15</span></span>
          <span className={`text-[10px] font-bold block ${peopleScore >= 11 ? 'text-emerald-700' : 'text-amber-600'}`}>
            {peopleScore >= 11 ? 'Stable' : 'Needs Empathy Work'}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 text-center shadow-2xs">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Process Governance</span>
          <span className="font-mono text-xl font-black text-slate-900">{processScore} <span className="text-xs text-slate-400 font-normal">/ 15</span></span>
          <span className={`text-[10px] font-bold block ${processScore >= 11 ? 'text-emerald-700' : 'text-amber-600'}`}>
            {processScore >= 11 ? 'Documented' : 'Vulnerable (P1)'}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 text-center shadow-2xs">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Technology Sequencing</span>
          <span className="font-mono text-xl font-black text-slate-900">{technologyScore} <span className="text-xs text-slate-400 font-normal">/ 15</span></span>
          <span className={`text-[10px] font-bold block ${technologyScore >= 11 ? 'text-emerald-700' : 'text-rose-600'}`}>
            {technologyScore >= 11 ? 'Properly Sequenced' : 'Tech-First Risk'}
          </span>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-1 text-center shadow-2xs">
          <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase block">Overall Readiness</span>
          <span className="font-mono text-xl font-black text-emerald-950">{totalScore} <span className="text-xs text-emerald-700 font-normal">/ 45</span></span>
          <span className="text-[10px] font-bold text-emerald-800 block">
            {lowScoringStatements.length} Active Risks
          </span>
        </div>
      </div>

      {/* 9 Diagnostic Questions */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
            Diagnostic Statements (Rate each from 1 = Not True Yet to 5 = Fully In Place)
          </h3>
          <span className="text-[10px] text-slate-500">1: Not True Yet • 3: Partially • 5: Fully Audited</span>
        </div>

        <div className="space-y-4">
          {QUESTIONS.map((q) => {
            const currentVal = ratings[q.id] || 3;
            const isLow = currentVal <= 2;

            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-4 sm:p-5 transition ${
                  isLow
                    ? 'border-amber-300 bg-amber-50/40 shadow-xs'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 sm:max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-mono font-bold text-slate-800">
                        {q.id}
                      </span>
                      <span className="rounded bg-slate-100 text-slate-600 text-[9px] font-mono font-bold px-1.5 py-0.2 uppercase">
                        {q.categoryLabel}
                      </span>
                      {isLow && (
                        <span className="rounded bg-rose-100 text-rose-800 text-[9px] font-bold px-1.5 py-0.2 flex items-center gap-1">
                          <AlertTriangle className="h-2.5 w-2.5" />
                          Identified Project Vulnerability
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                      {q.statement}
                    </p>
                  </div>

                  {/* 1 to 5 Pill Selector */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((score) => {
                      const isSelected = currentVal === score;
                      return (
                        <button
                          key={score}
                          type="button"
                          onClick={() => handleRate(q.id, score)}
                          className={`h-9 w-9 rounded-xl font-mono text-xs font-bold transition flex items-center justify-center ${
                            isSelected
                              ? score <= 2
                                ? 'bg-amber-600 text-white shadow-xs'
                                : 'bg-emerald-700 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {score}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DYNAMIC: MY RISK LIST — CARRY THESE INTO MODULE 2 */}
      <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-700" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-950 font-mono">
              MY RISK LIST — CARRY THESE INTO MODULE 2
            </h3>
          </div>
          <span className="rounded-full bg-amber-200/70 text-amber-900 font-mono font-bold text-[10px] px-2.5 py-0.5">
            {lowScoringStatements.length} Items Scoring ≤ 2
          </span>
        </div>

        <p className="text-xs text-amber-900 leading-relaxed">
          The ZWL diagnostic rule: <strong>Any statement scoring 2 or below represents an active project vulnerability.</strong> 
          Do not hide these. In Module 2 (Stakeholder & Empathy Mapping), you will map out solutions for every item on this list.
        </p>

        {lowScoringStatements.length > 0 ? (
          <div className="space-y-2.5 pt-1">
            {lowScoringStatements.map((q) => (
              <div
                key={q.id}
                className="flex items-start gap-3 rounded-xl border border-amber-200 bg-white p-3.5 shadow-2xs"
              >
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-900 font-mono font-bold text-[10px] mt-0.5">
                  #{q.id}
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-slate-900">
                    {q.statement}
                  </p>
                  <p className="text-rose-700 font-medium text-[11px]">
                    Risk: {q.lowScoreRisk}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-emerald-200 p-4 rounded-xl text-center text-xs text-emerald-800 font-medium">
            ✓ Excellent! No statements scored 2 or below. Your readiness baseline is stable across People, Process, and Technology.
          </div>
        )}
      </div>

    </div>
  );
};
