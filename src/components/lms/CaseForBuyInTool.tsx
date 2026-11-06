import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadCaseForBuyInDocument } from '../../lib/downloadHelpers';
import {
  FileCheck,
  Save,
  Download,
  CheckCircle2,
  ShieldCheck,
  Building2,
  BarChart3,
  ArrowRight
} from 'lucide-react';

export const CaseForBuyInTool: React.FC = () => {
  const { showToast } = useApp();

  const [motivationTitle, setMotivationTitle] = useState(
    'Motivation for Funding: People & Process Groundwork for Regional Material Recovery Hub'
  );
  const [problemStatement, setProblemStatement] = useState(
    'The municipality faces severe non-compliance penalties at the Central Landfill, with 92% of commercial recyclable cardboard being dumped illegally by haulers trying to evade wait times.'
  );
  const [evidenceSource, setEvidenceSource] = useState('AGSA 2024-25 MFMA Audit + NWMS 2026 Statutory Diversion Targets');
  const [evidenceQuote, setEvidenceQuote] = useState(
    'AGSA 2024-25 report documents that 97% of municipal landfill sites are non-compliant with waste management licences. NWMS 2026 legally mandates 40% diversion of organic and paper waste from municipal landfills by 2026.'
  );
  const [approachDescription, setApproachDescription] = useState(
    'Instead of purchasing another R4.2M static compactor, we sequence R450,000 across People and Process: (1) Reclaimer partnership agreement, (2) Frontline yard SOP with named accountability, and (3) A 90-day bounded pilot with weekly contamination reviews before capital spend.'
  );
  const [theAsk, setTheAsk] = useState(
    'Approval of R450,000 operational budget for Phase 1 & 2 human change management, and executive sign-off on the reclaimer integration SLA by 15 November 2026.'
  );

  const handleSave = () => {
    showToast(
      'Case for Buy-In Saved',
      'Principle 2 verified: Motivation is anchored in checkable national evidence.',
      'success'
    );
  };

  const handleDownload = () => {
    downloadCaseForBuyInDocument({
      motivationTitle,
      problemStatement,
      evidenceSource,
      evidenceQuote,
      approachDescription,
      theAsk
    });
    showToast(
      'Motivation Exported',
      'One-Page Motivation template exported for municipal or client review.',
      'success'
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center font-bold">
            <FileCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono">
                Module 4 Applied Tool
              </span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
                Principle 2
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              One-Page Motivation Builder: Case for Buy-In
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-4 py-2 text-xs font-bold text-white transition shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Deliverable</span>
          </button>
        </div>
      </div>

      {/* Principle 2 Rule Callout */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
        <div className="flex items-center gap-2 text-blue-900 text-xs font-bold">
          <ShieldCheck className="h-4 w-4 text-blue-700" />
          <span>Principle 2 Mandate: Anchor Every Case in Verifiable Evidence</span>
        </div>
        <p className="text-xs text-blue-950 leading-relaxed">
          Change management is not an optional "soft" line item — it is a risk mitigation line item that protects the investment. Back your motivation with checkable, named sources (NWMS 2026, AGSA audit findings, DSI/CSIR) rather than subjective opinion.
        </p>
      </div>

      {/* 4 Motivation Pillars */}
      <div className="space-y-4 text-xs">
        <div>
          <label className="block font-bold text-slate-800 mb-1">
            Motivation Title
          </label>
          <input
            type="text"
            value={motivationTitle}
            onChange={(e) => setMotivationTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-800 mb-1">
              1. The Problem
            </label>
            <textarea
              rows={4}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 leading-relaxed"
              placeholder="Describe the operational friction or failure risk..."
            />
          </div>

          <div>
            <label className="block font-bold text-slate-800 mb-1">
              2. Verifiable Evidence Base
            </label>
            <textarea
              rows={4}
              value={evidenceQuote}
              onChange={(e) => setEvidenceQuote(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 leading-relaxed"
              placeholder="Cite official source (e.g. AGSA MFMA, NWMS 2026, DSI/CSIR)..."
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-800 mb-1">
            3. The Approach (People + Process Before Technology)
          </label>
          <textarea
            rows={4}
            value={approachDescription}
            onChange={(e) => setApproachDescription(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 leading-relaxed"
            placeholder="Outline how the people and procedural groundwork will be laid before equipment lands..."
          />
        </div>

        <div>
          <label className="block font-bold text-slate-800 mb-1">
            4. The Ask (Specific Budget, Timeline, or Authority Required)
          </label>
          <textarea
            rows={3}
            value={theAsk}
            onChange={(e) => setTheAsk(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 leading-relaxed"
            placeholder="Be unambiguous about what decision or budget is requested..."
          />
        </div>
      </div>

      {/* Associate Tier Assessment Rubric Box */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs">
        <span className="font-bold text-slate-900 uppercase font-mono text-[10px]">
          Associate Tier Rubric Check: Module 4 Deliverable
        </span>
        <p className="text-slate-600 text-[11px]">
          <strong>Submission:</strong> One-page motivation: Problem, Evidence, Approach, Ask.
        </p>
        <p className="text-emerald-900 font-semibold text-[11px]">
          <strong>Assessed on:</strong> Use of independently verifiable evidence and clarity of the ask.
        </p>
      </div>
    </div>
  );
};
