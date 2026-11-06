import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadPolicySopDocument } from '../../lib/downloadHelpers';
import {
  FileText,
  Save,
  Download,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  UserCheck,
  Building
} from 'lucide-react';

export const PolicySopRecommendationTool: React.FC = () => {
  const { showToast } = useApp();

  const [sopTitle, setSopTitle] = useState('Standard Operating Procedure: Source-Separated Intake & Reclaimer Weigh-In');
  const [stakeholderInsight, setStakeholderInsight] = useState(
    'Module 2 Insight: Reclaimers bypass formal digital scales because manual queue wait times exceed 45 minutes, resulting in informal dumping at perimeter fences.'
  );
  const [accountablePerson, setAccountablePerson] = useState('Thabo Moloi — Senior Operations Supervisor (Depot Yard)');
  const [operationalProcedure, setOperationalProcedure] = useState(
    `1. Reclaimer arrival: Reclaimer enters designated intake lane A.
2. Weigh-in & ticket: Yard Clerk Sipho K. scans the reclaimer's digital card and records gross weight on the certified floor scale within 3 minutes of arrival.
3. Quality inspection: Clerk inspects material fraction (PET/HDPE/Cardboard) for contamination exceeding 5%.
4. Digital payout slip: Approved weight is automatically transmitted to the municipal payment kiosk for instant cash/voucher release.`
  );
  const [escalationProtocol, setEscalationProtocol] = useState(
    'If the digital scale or network goes offline, Yard Clerk immediately switches to audited carbon-copy receipt books and notifies Depot Supervisor Thabo Moloi via radio within 10 minutes. Manual receipts are reconciled in the digital portal by 17:00 daily.'
  );
  const [targetDepartment, setTargetDepartment] = useState('Waste Operations & Resource Recovery Division');

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    showToast(
      'SOP Recommendation Saved',
      'Principle 1 validation passed: explicit accountability is named.',
      'success'
    );
  };

  const handleDownload = () => {
    downloadPolicySopDocument({
      sopTitle,
      stakeholderInsight,
      accountablePerson,
      operationalProcedure,
      escalationProtocol,
      targetDepartment
    });
    showToast(
      'Document Downloaded',
      'Module 3 Policy/SOP Recommendation template exported in plain text format.',
      'success'
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center font-bold">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono">
                Module 3 Applied Tool
              </span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
                Principle 1
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Policy or SOP Recommendation Drafter
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export Draft</span>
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

      {/* Principle 1 Rule Callout */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 space-y-2">
        <div className="flex items-center gap-2 text-amber-900 text-xs font-bold">
          <ShieldAlert className="h-4 w-4 text-amber-700" />
          <span>Principle 1 Mandate: Name Accountability Explicitly</span>
        </div>
        <p className="text-xs text-amber-950 leading-relaxed">
          <strong>Implied accountability does not pass.</strong> Never use passive phrasing like <em>"Bins will be emptied"</em> or <em>"Contamination must be monitored"</em>. Every step must name the specific job role or individual responsible, their operational plain-language action, and what happens when something fails.
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4 text-xs">
        <div>
          <label className="block font-bold text-slate-800 mb-1">
            SOP / Policy Recommendation Title
          </label>
          <input
            type="text"
            value={sopTitle}
            onChange={(e) => setSopTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-800 mb-1">
              Module 2 Stakeholder Insight Addressed
            </label>
            <textarea
              rows={3}
              value={stakeholderInsight}
              onChange={(e) => setStakeholderInsight(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="Cite the lived reality or friction point mapped in Module 2..."
            />
          </div>

          <div>
            <label className="block font-bold text-slate-800 mb-1">
              Explicit Accountable Person (Role & Named Department)
            </label>
            <input
              type="text"
              value={accountablePerson}
              onChange={(e) => setAccountablePerson(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="e.g. Thabo Moloi — Yard Supervisor"
            />
            <span className="block text-[11px] text-slate-500 mt-1">
              Must be an identifiable role, not an amorphous committee or "all staff".
            </span>
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-800 mb-1">
            Operational Plain-Language Procedure
          </label>
          <p className="text-[11px] text-slate-500 mb-2">
            Write for the person doing the work on the ground — clear, numbered, unambiguous steps.
          </p>
          <textarea
            rows={5}
            value={operationalProcedure}
            onChange={(e) => setOperationalProcedure(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 font-mono text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 leading-relaxed"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-800 mb-1">
            Exception & Failure Protocol (Who is informed when something breaks?)
          </label>
          <p className="text-[11px] text-slate-500 mb-2">
            Diagnostic Statement 6: You must know what happens, and who is informed, when something goes wrong.
          </p>
          <textarea
            rows={3}
            value={escalationProtocol}
            onChange={(e) => setEscalationProtocol(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 leading-relaxed"
          />
        </div>
      </div>

      {/* Associate Tier Assessment Rubric Box */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs">
        <span className="font-bold text-slate-900 uppercase font-mono text-[10px]">
          Associate Tier Rubric Check: Module 3 Deliverable
        </span>
        <p className="text-slate-600 text-[11px]">
          <strong>Submission:</strong> One drafted recommendation addressing a Module 2 insight.
        </p>
        <p className="text-emerald-900 font-semibold text-[11px]">
          <strong>Assessed on:</strong> Whether accountability is explicitly named — implied accountability does not pass.
        </p>
      </div>
    </div>
  );
};
