import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadProjectRoadmapExcel } from '../../lib/downloadHelpers';
import {
  Calendar,
  Save,
  Download,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

interface RoadmapPhase {
  phaseNumber: number;
  name: string;
  focus: string;
  what: string;
  whoAccountable: string;
  targetDate: string;
  successMetric: string;
}

export const ProjectRoadmapTool: React.FC = () => {
  const { showToast } = useApp();

  const [projectTitle, setProjectTitle] = useState('Municipal Material Recovery Hub Pilot');
  const [phases, setPhases] = useState<RoadmapPhase[]>([
    {
      phaseNumber: 1,
      name: 'Phase 1: Stakeholder & Policy Alignment',
      focus: 'People & Process Groundwork (Module 2 & 3 deliverables)',
      what: 'Conduct reclaimer & municipal ward consultation, sign formal SLA, and approve operational SOP with named accountability protocols.',
      whoAccountable: 'Lead Waste Manager & Ward Councillor',
      targetDate: '2026-10-15',
      successMetric: 'Signed SLA & approved SOP addressing reclaimer payout timeline'
    },
    {
      phaseNumber: 2,
      name: 'Phase 2: Training & Capacity Building',
      focus: 'Human Capability & Safety Readiness',
      what: 'Train frontline sorters, weighbridge clerks, and collection drivers on sorting standards, safety protocols, and grievance reporting.',
      whoAccountable: 'Site Operations Supervisor',
      targetDate: '2026-11-01',
      successMetric: '100% staff certified on SOP and hazardous waste protocol'
    },
    {
      phaseNumber: 3,
      name: 'Phase 3: Pilot Implementation',
      focus: 'Controlled Rollout & Feedback Loop (Module 4 & 5)',
      what: 'Deploy intake scales and begin pilot sorting on 2 designated commercial waste streams with weekly feedback clinics.',
      whoAccountable: 'Project Implementation Lead & Data Officer',
      targetDate: '2026-11-15',
      successMetric: '80% diversion rate achieved on target streams with zero stoppage days'
    },
    {
      phaseNumber: 4,
      name: 'Phase 4: Scale & System Integration',
      focus: 'Long-Term Institutionalization',
      what: 'Expand intake to full municipal ward boundary, connect digital traceability to PRO compliance reporting, and publish audit results.',
      whoAccountable: 'Executive Director: Environmental Compliance',
      targetDate: '2027-02-01',
      successMetric: 'Accredited NWMS 2026 compliance certificate & full self-funding'
    }
  ]);

  const updatePhase = (idx: number, field: keyof RoadmapPhase, val: string) => {
    setPhases((prev) => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: val };
      return copy;
    });
  };

  const handleExport = () => {
    downloadProjectRoadmapExcel();
    showToast(
      'Roadmap Exported',
      `4-Phase Roadmap for "${projectTitle}" exported as Toolkit Item 4 (.xlsx). Ready for Module 5 submission.`,
      'success'
    );
  };

  const handleSave = () => {
    showToast(
      'Deliverable Saved',
      '4-Phase Project Roadmap saved to your Associate Certification portfolio.',
      'success'
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8 shadow-xs animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-emerald-100 text-emerald-900 text-[10px] font-mono font-bold px-2 py-0.5">
              TOOLKIT ITEM 4
            </span>
            <span className="text-xs font-bold text-slate-500">
              4-Phase Project Roadmap Template
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
            4-PHASE SEQUENCED IMPLEMENTATION ROADMAP
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            The ZWL rule: Alignment & Training (People/Process) must always be scheduled before Pilot & Scale (Technology).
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

      {/* Project Context */}
      <div className="space-y-1 bg-slate-50 border border-slate-200 p-4 rounded-2xl">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
          Project / Strategic Venture Title:
        </label>
        <input
          type="text"
          value={projectTitle}
          onChange={(e) => setProjectTitle(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
        />
      </div>

      {/* 4 Phases */}
      <div className="space-y-6">
        {phases.map((p, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-2xs hover:border-emerald-300 transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-100 text-emerald-900 font-mono font-bold text-xs">
                  0{p.phaseNumber}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{p.name}</h3>
                  <span className="text-[11px] text-emerald-800 font-medium">{p.focus}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-[10px] font-bold uppercase text-slate-500">Target Date:</label>
                <input
                  type="date"
                  value={p.targetDate}
                  onChange={(e) => updatePhase(idx, 'targetDate', e.target.value)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-800 font-mono focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Inputs: What, Accountable Role, Success Metric */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
              <div className="lg:col-span-6 space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                  Action & Operational Scope (What happens in this phase):
                </label>
                <textarea
                  rows={3}
                  value={p.what}
                  onChange={(e) => updatePhase(idx, 'what', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="lg:col-span-3 space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1">
                  <UserCheck className="h-3 w-3 text-emerald-700" />
                  Accountable Role (Principle 1):
                </label>
                <input
                  type="text"
                  value={p.whoAccountable}
                  onChange={(e) => updatePhase(idx, 'whoAccountable', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none"
                  placeholder="e.g. Lead Waste Manager"
                />
                <span className="text-[10px] text-slate-400 block">
                  Must name a specific accountable position, not a general department.
                </span>
              </div>

              <div className="lg:col-span-3 space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-sky-700" />
                  Verifiable Metric / Deliverable:
                </label>
                <textarea
                  rows={2}
                  value={p.successMetric}
                  onChange={(e) => updatePhase(idx, 'successMetric', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800 focus:bg-white focus:outline-none"
                  placeholder="e.g. Signed SLA, verified audit"
                />
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
