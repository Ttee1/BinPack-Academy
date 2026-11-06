import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadStakeholderMatrixExcel } from '../../lib/downloadHelpers';
import {
  Users,
  Save,
  Download,
  Lightbulb,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Eye,
  Heart,
  Brain
} from 'lucide-react';

interface StakeholderQuadrant {
  category: string;
  categoryDesc: string;
  whoIsThis: string;
  says: string;
  does: string;
  thinks: string;
  feels: string;
}

export const StakeholderEmpathyMappingTool: React.FC = () => {
  const { showToast } = useApp();

  const [projectBrief, setProjectBrief] = useState('Municipal Material Recovery Hub Pilot');
  const [keyInsight, setKeyInsight] = useState(
    'Waste reclaimers fear being criminalized or displaced by digital weighbridge automation; bringing them into the governance committee as paid sorting leads eliminates sabotage and boosts recovery by 40%.'
  );

  const [quadrants, setQuadrants] = useState<StakeholderQuadrant[]>([
    {
      category: '1. Direct Users',
      categoryDesc: 'Waste reclaimers, buyback operators, sorting staff, municipal truck drivers',
      whoIsThis: 'Informal waste reclaimers & sorting floor operators',
      says: '"The new digital scale will take longer and slow down our daily payouts."',
      does: 'Bypasses the electronic intake and dumps sorted bales outside the perimeter gate.',
      thinks: '"They are trying to automate us out of our livelihood to save corporate fees."',
      feels: 'Anxious, defensive, mistrustful of formal municipal management.'
    },
    {
      category: '2. Indirect Stakeholders',
      categoryDesc: 'Surrounding local communities, adjacent shop owners, scrap metal aggregators',
      whoIsThis: 'Ward committee members and commercial shop owners on route',
      says: '"We support recycling, but we do not want trucks blocking traffic and littering streets."',
      does: 'Lodges environmental health complaints with ward councillor during pilot month.',
      thinks: '"This project will become an unmanaged dumpsite if security isn\'t named."',
      feels: 'Skeptical of municipal enforcement promises.'
    },
    {
      category: '3. Decision-Makers',
      categoryDesc: 'Municipal waste directors, ward councillors, environmental health inspectors',
      whoIsThis: 'Executive Director: Waste Management & Environmental Compliance',
      says: '"We need this operating before the next NWMS 2026 reporting cycle deadline."',
      does: 'Demands rapid procurement of compactor and digital scale before SOPs are drafted.',
      thinks: '"If we don\'t show capital expenditure, the National Treasury Grant may be revoked."',
      feels: 'Under immense political and regulatory compliance pressure.'
    },
    {
      category: '4. Financiers',
      categoryDesc: 'Producer Responsibility Organisations (PROs), Development Banks, CFOs',
      whoIsThis: 'Packaging PRO / Corporate Extended Producer Responsibility Fund',
      says: '"We can fund infrastructure, but operational change management must be self-sustaining."',
      does: 'Requires audited monthly diversion certificates and verifiable traceability before releasing tranches.',
      thinks: '"If frontline workers abandon the system, our capital investment is stranded."',
      feels: 'Risk-averse, focused on compliance audits and data governance.'
    }
  ]);

  const updateQuadrant = (idx: number, field: keyof StakeholderQuadrant, val: string) => {
    setQuadrants((prev) => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: val };
      return copy;
    });
  };

  const handleExport = () => {
    downloadStakeholderMatrixExcel();
    showToast(
      'Empathy Map Exported',
      `Stakeholder & Empathy Matrix for "${projectBrief}" exported as Toolkit Item 3 (.xlsx). Carry key insight to Module 3.`,
      'success'
    );
  };

  const handleSave = () => {
    showToast(
      'Deliverable Saved',
      'Stakeholder & Empathy Mapping matrix saved to your Associate Certification portfolio.',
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
              TOOLKIT ITEM 3
            </span>
            <span className="text-xs font-bold text-slate-500">
              Stakeholder & Empathy Mapping Template
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
            STAKEHOLDER & EMPATHY MAPPING MATRIX
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Map out Direct Users, Indirect Stakeholders, Decision-Makers, and Financiers across what they Say, Do, Think, and Feel.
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

      {/* Project Brief Input */}
      <div className="space-y-1 bg-slate-50 border border-slate-200 p-4 rounded-2xl">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
          Project or Intervention Context:
        </label>
        <input
          type="text"
          value={projectBrief}
          onChange={(e) => setProjectBrief(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
          placeholder="e.g. Municipal Material Recovery Hub Pilot"
        />
      </div>

      {/* 4 Quadrants Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {quadrants.map((q, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs hover:border-emerald-300 transition"
          >
            <div className="border-b border-slate-100 pb-3">
              <span className="font-mono text-[10px] font-bold text-emerald-800 uppercase block">
                {q.category}
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {q.categoryDesc}
              </p>
              <div className="mt-2">
                <input
                  type="text"
                  value={q.whoIsThis}
                  onChange={(e) => updateQuadrant(idx, 'whoIsThis', e.target.value)}
                  className="w-full text-xs font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:bg-white focus:outline-none"
                  placeholder="Specific role or persona"
                />
              </div>
            </div>

            {/* Says & Does */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  <MessageSquare className="h-3 w-3 text-emerald-700" />
                  What they SAY (Out Loud)
                </label>
                <textarea
                  rows={2}
                  value={q.says}
                  onChange={(e) => updateQuadrant(idx, 'says', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  <Eye className="h-3 w-3 text-sky-700" />
                  What they DO (Observed Behaviour)
                </label>
                <textarea
                  rows={2}
                  value={q.does}
                  onChange={(e) => updateQuadrant(idx, 'does', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Thinks & Feels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  <Brain className="h-3 w-3 text-purple-700" />
                  What they THINK (Unspoken)
                </label>
                <textarea
                  rows={2}
                  value={q.thinks}
                  onChange={(e) => updateQuadrant(idx, 'thinks', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  <Heart className="h-3 w-3 text-rose-700" />
                  What they FEEL (Fears & Hopes)
                </label>
                <textarea
                  rows={2}
                  value={q.feels}
                  onChange={(e) => updateQuadrant(idx, 'feels', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* DEDICATED SYNTHESIS BOX: KEY INSIGHT TO CARRY INTO MODULE 3 */}
      <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-emerald-800" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-950 font-mono">
            KEY INSIGHT TO CARRY INTO MODULE 3
          </h3>
        </div>

        <p className="text-xs text-emerald-900 leading-relaxed">
          What is the single human insight that most changes how this intervention should be designed and governed? 
          (This will be drafted directly into your Module 3 Policy Clause / SOP).
        </p>

        <textarea
          rows={3}
          value={keyInsight}
          onChange={(e) => setKeyInsight(e.target.value)}
          className="w-full rounded-xl border border-emerald-300 bg-white p-3 text-xs sm:text-sm text-slate-900 font-medium focus:border-emerald-700 focus:outline-none shadow-2xs"
          placeholder="e.g. Reclaimers are concerned about delayed payouts; creating daily mobile cash voucher protocol resolves resistance."
        />
      </div>

    </div>
  );
};
