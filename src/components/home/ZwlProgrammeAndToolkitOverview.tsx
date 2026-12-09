import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Briefcase,
  FileText,
  Layers,
  Download,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  Users,
  Target,
  ShieldCheck,
  Clock,
  Building2,
  Mail,
  Phone,
  Globe,
  Award,
  Calendar,
  Compass,
  FileSpreadsheet,
  BarChart3,
  Check
} from 'lucide-react';
import {
  zwlCourseProgrammeData,
  zwlToolkitOverviewData,
  zwlMunicipalCourseProgrammeData,
  zwlMunicipalToolkitOverviewData,
  zwlPrivateSectorCourseProgrammeData,
  zwlPrivateSectorToolkitOverviewData
} from '../../data/zwlOverviewData';
import {
  downloadCourseGuidePdf,
  downloadMunicipalToolkitGuidePdf,
  downloadToolkitGuidePdf
} from '../../lib/downloadHelpers';
import { useApp } from '../../context/AppContext';

export const ZwlProgrammeAndToolkitOverview: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<'individuals' | 'municipalities' | 'private-sector'>('individuals');
  const [activeTab, setActiveTab] = useState<'programme' | 'toolkit'>('programme');
  const { setActiveView, setSelectedCourseId, requireAuthForAction, courses, showToast } = useApp();

  const isMunicipal = selectedTrack === 'municipalities';
  const isPrivateSector = selectedTrack === 'private-sector';
  const currentCourseData = isMunicipal
    ? zwlMunicipalCourseProgrammeData
    : isPrivateSector
    ? zwlPrivateSectorCourseProgrammeData
    : zwlCourseProgrammeData;
  const currentToolkitData = isMunicipal
    ? zwlMunicipalToolkitOverviewData
    : isPrivateSector
    ? zwlPrivateSectorToolkitOverviewData
    : zwlToolkitOverviewData;
  const currentCourseId = isMunicipal
    ? 'course-zwl-municipalities'
    : isPrivateSector
    ? 'course-zwl-private-sector'
    : 'course-zwl-individuals';
  const matchedCourse = courses.find((c) => c.id === currentCourseId) || courses[0];

  const handleScrollToEnrollment = () => {
    const el = document.getElementById('featured-course-cards');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenCourse = () => {
    requireAuthForAction(() => {
      setSelectedCourseId(currentCourseId);
      setActiveView('course-detail');
    }, `Create a profile or log in to view the interactive syllabus and lesson details for ${currentCourseData.title}.`);
  };

  const handleDownloadSyllabus = () => {
    requireAuthForAction(() => {
      if (matchedCourse) {
        downloadCourseGuidePdf(matchedCourse);
        showToast('Syllabus Downloaded', `${currentCourseData.title} course syllabus PDF downloaded successfully.`, 'success');
      }
    }, `Create a profile or log in to download the syllabus PDF for ${currentCourseData.title}.`);
  };

  const handleDownloadToolkitExcerpt = () => {
    requireAuthForAction(() => {
      if (isMunicipal) {
        downloadMunicipalToolkitGuidePdf();
      } else {
        downloadToolkitGuidePdf();
      }
      showToast('Toolkit Guide Downloaded', `${currentToolkitData.title} overview guide downloaded.`, 'success');
    }, `Create a profile or log in to download the ${currentToolkitData.title} overview guide.`);
  };

  return (
    <div className="space-y-8">
      {/* Top Track Selector: Course 1 (Individuals) vs Course 2 (Municipalities) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#187935]" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              Select Your Certification Track
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-slate-500 hidden sm:inline">
            3 Structured Courses Aligned to the ZWL Equation
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* COURSE 1 CARD */}
          <button
            type="button"
            id="track-btn-individuals"
            onClick={() => setSelectedTrack('individuals')}
            className={`text-left rounded-2xl border-2 p-5 sm:p-6 transition-all relative ${
              selectedTrack === 'individuals'
                ? 'border-l-4 border-l-[#FFD100] border-t border-r border-b border-blue-900/40 bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] text-white shadow-xl'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className={`rounded-md font-mono font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 border ${
                selectedTrack === 'individuals'
                  ? 'bg-[#FFD100]/15 text-[#FFD100] border-[#FFD100]/40'
                  : 'bg-emerald-100 text-emerald-900 border-emerald-300'
              }`}>
                COURSE 1 • ASSOCIATE TIER
              </span>
              {selectedTrack === 'individuals' && (
                <span className="flex items-center gap-1 text-[11px] font-bold text-[#FFD100]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Active Track</span>
                </span>
              )}
            </div>

            <h4 className={`text-lg sm:text-xl font-black tracking-tight ${
              selectedTrack === 'individuals' ? 'text-white' : 'text-slate-900'
            }`}>
              ZWL FOR INDIVIDUALS
            </h4>
            <p className={`text-xs font-medium italic mt-0.5 ${
              selectedTrack === 'individuals' ? 'text-cyan-300' : 'text-emerald-800'
            }`}>
              People-Centred Design for Waste & Circular Economy Practitioners
            </p>
            <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${
              selectedTrack === 'individuals' ? 'text-slate-200/90' : 'text-slate-600'
            }`}>
              Equips sustainability consultants, circular entrepreneurs, and early-career practitioners with change management methods to succeed on the first attempt.
            </p>

            <div className={`flex flex-wrap items-center gap-3 mt-4 text-[11px] font-medium pt-3 border-t ${
              selectedTrack === 'individuals' ? 'text-slate-300 border-blue-900/40' : 'text-slate-500 border-slate-100'
            }`}>
              <span className={`flex items-center gap-1.5 ${selectedTrack === 'individuals' ? 'text-white' : 'text-slate-700'}`}>
                <Users className={`h-3.5 w-3.5 ${selectedTrack === 'individuals' ? 'text-white' : 'text-emerald-700'}`} />
                <span>Consultants, Founders & Freelancers</span>
              </span>
              <span>•</span>
              <span className={`flex items-center gap-1.5 ${selectedTrack === 'individuals' ? 'text-white' : 'text-slate-700'}`}>
                <Clock className={`h-3.5 w-3.5 ${selectedTrack === 'individuals' ? 'text-white' : 'text-emerald-700'}`} />
                <span>5 Half-Day Modules (17.5h)</span>
              </span>
            </div>
          </button>

          {/* COURSE 2 CARD */}
          <button
            type="button"
            id="track-btn-municipalities"
            onClick={() => setSelectedTrack('municipalities')}
            className={`text-left rounded-2xl border-2 p-5 sm:p-6 transition-all relative ${
              selectedTrack === 'municipalities'
                ? 'border-l-4 border-l-[#FFD100] border-t border-r border-b border-blue-900/40 bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] text-white shadow-xl'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className={`rounded-md font-mono font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 border ${
                selectedTrack === 'municipalities'
                  ? 'bg-[#FFD100]/15 text-[#FFD100] border-[#FFD100]/40'
                  : 'bg-emerald-100 text-emerald-900 border-emerald-300'
              }`}>
                COURSE 2 • PRACTITIONER TIER
              </span>
              {selectedTrack === 'municipalities' && (
                <span className="flex items-center gap-1 text-[11px] font-bold text-[#FFD100]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Active Track</span>
                </span>
              )}
            </div>

            <h4 className={`text-lg sm:text-xl font-black tracking-tight ${
              selectedTrack === 'municipalities' ? 'text-white' : 'text-slate-900'
            }`}>
              ZWL FOR MUNICIPALITIES
            </h4>
            <p className={`text-xs font-medium italic mt-0.5 ${
              selectedTrack === 'municipalities' ? 'text-cyan-300' : 'text-emerald-800'
            }`}>
              People-Centred Design for Waste Transformation
            </p>
            <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${
              selectedTrack === 'municipalities' ? 'text-slate-200/90' : 'text-slate-600'
            }`}>
              Purpose-built for municipal governance, IDP and MTREF budget cycles, workforce dynamics, and informal waste reclaimer co-operatives.
            </p>

            <div className={`flex flex-wrap items-center gap-3 mt-4 text-[11px] font-medium pt-3 border-t ${
              selectedTrack === 'municipalities' ? 'text-slate-300 border-blue-900/40' : 'text-slate-500 border-slate-100'
            }`}>
              <span className={`flex items-center gap-1.5 ${selectedTrack === 'municipalities' ? 'text-white' : 'text-slate-700'}`}>
                <Building2 className={`h-3.5 w-3.5 ${selectedTrack === 'municipalities' ? 'text-white' : 'text-emerald-700'}`} />
                <span>Municipal Officials, Leads & Council</span>
              </span>
              <span>•</span>
              <span className={`flex items-center gap-1.5 ${selectedTrack === 'municipalities' ? 'text-white' : 'text-slate-700'}`}>
                <Clock className={`h-3.5 w-3.5 ${selectedTrack === 'municipalities' ? 'text-white' : 'text-emerald-700'}`} />
                <span>5 Half-Day Modules (17.5h)</span>
              </span>
            </div>
          </button>

          {/* COURSE 3 CARD */}
          <button
            type="button"
            id="track-btn-private-sector"
            onClick={() => setSelectedTrack('private-sector')}
            className={`text-left rounded-2xl border-2 p-5 sm:p-6 transition-all relative ${
              selectedTrack === 'private-sector'
                ? 'border-l-4 border-l-[#FFD100] border-t border-r border-b border-blue-900/40 bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] text-white shadow-xl'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className={`rounded-md font-mono font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 border ${
                selectedTrack === 'private-sector'
                  ? 'bg-[#FFD100]/15 text-[#FFD100] border-[#FFD100]/40'
                  : 'bg-emerald-100 text-emerald-900 border-emerald-300'
              }`}>
                COURSE 3 • PRACTITIONER TIER
              </span>
              {selectedTrack === 'private-sector' && (
                <span className="flex items-center gap-1 text-[11px] font-bold text-[#FFD100]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Active Track</span>
                </span>
              )}
            </div>

            <h4 className={`text-lg sm:text-xl font-black tracking-tight ${
              selectedTrack === 'private-sector' ? 'text-white' : 'text-slate-900'
            }`}>
              ZWL FOR PRIVATE SECTOR
            </h4>
            <p className={`text-xs font-medium italic mt-0.5 ${
              selectedTrack === 'private-sector' ? 'text-cyan-300' : 'text-emerald-800'
            }`}>
              People-Centred Design for Corporate Waste & Circular Economy Transformation
            </p>
            <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${
              selectedTrack === 'private-sector' ? 'text-slate-200/90' : 'text-slate-600'
            }`}>
              Built for businesses turning waste, recycling and EPR obligations into real performance, not just reporting.
            </p>

            <div className={`flex flex-wrap items-center gap-3 mt-4 text-[11px] font-medium pt-3 border-t ${
              selectedTrack === 'private-sector' ? 'text-slate-300 border-blue-900/40' : 'text-slate-500 border-slate-100'
            }`}>
              <span className={`flex items-center gap-1.5 ${selectedTrack === 'private-sector' ? 'text-white' : 'text-slate-700'}`}>
                <Briefcase className={`h-3.5 w-3.5 ${selectedTrack === 'private-sector' ? 'text-white' : 'text-emerald-700'}`} />
                <span>ESG, Operations & Procurement Leads</span>
              </span>
              <span>•</span>
              <span className={`flex items-center gap-1.5 ${selectedTrack === 'private-sector' ? 'text-white' : 'text-slate-700'}`}>
                <Clock className={`h-3.5 w-3.5 ${selectedTrack === 'private-sector' ? 'text-white' : 'text-emerald-700'}`} />
                <span>5 Half-Day Modules (17.5h)</span>
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Segmented Selector for Active Course: Programme Overview vs Toolkit Overview */}
      <div className="rounded-3xl border border-slate-200 bg-white p-2.5 shadow-xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex p-1 bg-slate-100 rounded-2xl w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('programme')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-xl px-4 sm:px-6 py-3 text-xs sm:text-sm font-bold transition ${
                activeTab === 'programme'
                  ? 'bg-[#187935] text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>
                {isMunicipal
                  ? 'ZWL For Municipalities (Course Overview)'
                  : isPrivateSector
                  ? 'ZWL For Private Sector (Course Overview)'
                  : 'ZWL For Individuals (Course Overview)'}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('toolkit')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-xl px-4 sm:px-6 py-3 text-xs sm:text-sm font-bold transition ${
                activeTab === 'toolkit'
                  ? 'bg-[#187935] text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>
                {isMunicipal
                  ? 'ZWL Toolkit For Municipalities (Overview)'
                  : isPrivateSector
                  ? 'ZWL Private Sector Toolkit (Overview)'
                  : 'ZWL Toolkit For Individuals (Overview)'}
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 px-2 text-xs text-slate-500">
            <span className="hidden md:inline font-medium">Delivery:</span>
            <span className="rounded-lg bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-[11px] font-bold text-emerald-950">
              {activeTab === 'programme'
                ? isMunicipal
                  ? '5 Half-Day Municipal Programme Package'
                  : isPrivateSector
                  ? '5 Half-Day Private Sector Package'
                  : '5 Half-Day Individual Programme Package'
                : 'Included in Print + Digital Templates'}
            </span>
            <button
              onClick={handleScrollToEnrollment}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 hover:text-emerald-950 transition ml-1"
            >
              <span>View Packages</span>
              <ArrowDown className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* VIEW 1: COURSE PROGRAMME OVERVIEW                         */}
      {/* ========================================================= */}
      {activeTab === 'programme' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-10">
          {/* Header & Subtitle */}
          <div className="border-b border-slate-100 pb-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider">
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-900">
                  {currentCourseData.organisation}
                </span>
                <span>•</span>
                <span>{currentCourseData.programmeHeader}</span>
              </div>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-800">
                {isMunicipal || isPrivateSector ? 'Practitioner Tier Certification Pathway' : 'Associate Tier Certification Pathway'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {currentCourseData.title}
            </h1>
            <p className="text-sm sm:text-base font-medium text-emerald-800 italic">
              {currentCourseData.subtitle}
            </p>
          </div>

          {/* Course Overview Section */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-emerald-700" />
              <span>Course Overview</span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {currentCourseData.courseOverviewParagraphs.map((paragraph, idx) => (
                <p key={idx} className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* National Evidence Data Highlights */}
          <div className={`grid gap-4 ${currentCourseData.nationalStats.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {currentCourseData.nationalStats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/30 p-6 text-center shadow-xs"
              >
                <span className="block text-4xl sm:text-5xl font-black text-emerald-800 tracking-tight">
                  {stat.value}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-2">
                  {stat.label}
                </p>
                <span className="inline-block mt-1 text-[11px] font-mono text-slate-500">
                  Source: {stat.source}
                </span>
              </div>
            ))}
          </div>

          {/* Who It's For & Format Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Who It's For */}
            <div className="lg:col-span-5 rounded-2xl border border-emerald-800/40 bg-[#1e7637] text-[#eaecf0] p-6 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Users className="h-4 w-4 text-[#eef3ef]" />
                <span className="text-[#eff1f5]">Who It's For</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#eef1f5] leading-relaxed">
                {currentCourseData.whoItsFor}
              </p>
            </div>

            {/* Format */}
            <div className="lg:col-span-7 rounded-2xl border border-emerald-800/40 bg-[#1e7637] p-6 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#f0f5f1]" />
                <span className="text-[#f0f1f3]">Format</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {currentCourseData.format.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-[#edeff1] p-2.5 rounded-xl bg-[#1e7637] border border-emerald-800/60"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#eef3ef] shrink-0 mt-0.5" />
                    <span className="leading-snug text-[#edeff1]">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Outcomes */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Target className="h-4 w-4 text-emerald-700" />
              <span>Learning Outcomes</span>
            </h3>
            <p className="text-xs text-slate-600">
              By the end of this course, participants will be able to:
            </p>
            <div className="space-y-3">
              {currentCourseData.learningOutcomes.map((outcome, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 shadow-xs"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#187935] text-white font-bold text-xs">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium pt-0.5">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Programme Structure */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Layers className="h-4 w-4 text-emerald-700" />
                <span>Programme Structure</span>
              </h3>
              <span className="text-[11px] font-semibold text-slate-500">
                5 Modules • Half-Day Each
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-[#1e7637] text-[#f1f4f7] font-bold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="py-3 px-4 sm:px-6 w-1/3 bg-[#1e7637] text-[#e8eaee]">Module</th>
                      <th className="py-3 px-4 sm:px-6 bg-[#1e7637] text-[#f1f4f7]">Focus</th>
                      <th className="py-3 px-4 sm:px-6 w-28 text-right bg-[#1e7637] text-[#eeeef6]">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {currentCourseData.programmeStructure.map((item) => (
                      <tr key={item.moduleNumber} className="hover:bg-slate-50/80 transition">
                        <td className="py-3.5 px-4 sm:px-6 font-bold text-slate-900 align-top">
                          {item.module}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-slate-700 leading-relaxed align-top">
                          {item.focus}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-right align-top">
                          <span className="inline-block rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-800 whitespace-nowrap">
                            {item.duration}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Why Binpack & Contact Information */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-emerald-700" />
                <span>Why Binpack</span>
              </h3>
              <div className="space-y-3 mt-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentCourseData.whyBinpack.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Official Contact Footer Bar */}
            <div className="border-t border-slate-200/80 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <span className="font-bold text-slate-900">
                {currentCourseData.contactInfo.brand}
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://${currentCourseData.contactInfo.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-800 transition"
                >
                  <Globe className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{currentCourseData.contactInfo.website}</span>
                </a>
                <a
                  href={`mailto:${currentCourseData.contactInfo.email}`}
                  className="flex items-center gap-1.5 hover:text-emerald-800 transition"
                >
                  <Mail className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{currentCourseData.contactInfo.email}</span>
                </a>
                <a
                  href={`tel:${currentCourseData.contactInfo.phone}`}
                  className="flex items-center gap-1.5 hover:text-emerald-800 transition"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{currentCourseData.contactInfo.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                onClick={handleScrollToEnrollment}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#187935] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#135f29] transition shadow-md"
              >
                <span>Select {isMunicipal ? 'Municipal' : isPrivateSector ? 'Private Sector' : 'Individual'} Package Below</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                onClick={handleDownloadSyllabus}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4 text-emerald-700" />
                <span>Download Syllabus PDF</span>
              </button>
            </div>

            <button
              onClick={handleOpenCourse}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-slate-800 transition"
            >
              <span>View Interactive Syllabus & Lesson Details</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* VIEW 2: STANDALONE DIGITAL TOOLKIT OVERVIEW               */}
      {/* ========================================================= */}
      {activeTab === 'toolkit' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-10">
          {/* Header & Subtitle */}
          <div className="border-b border-slate-100 pb-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider">
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-900">
                  {currentToolkitData.organisation}
                </span>
                <span>•</span>
                <span>{currentToolkitData.productSuite}</span>
              </div>
              <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-bold text-amber-900">
                Included with Full 5-Day Course
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {currentToolkitData.title}
            </h1>
            <p className="text-sm sm:text-base font-medium text-emerald-800 italic">
              {currentToolkitData.subtitle}
            </p>
          </div>

          {/* What This Toolkit Is Section */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-emerald-700" />
              <span>What This Toolkit Is</span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {currentToolkitData.whatThisToolkitIsParagraphs.map((paragraph, idx) => (
                <p key={idx} className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* National Evidence Data Highlights */}
          <div className={`grid gap-4 ${currentToolkitData.nationalStats.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {currentToolkitData.nationalStats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/30 p-6 text-center shadow-xs"
              >
                <span className="block text-4xl sm:text-5xl font-black text-emerald-800 tracking-tight">
                  {stat.value}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-2">
                  {stat.label}
                </p>
                <span className="inline-block mt-1 text-[11px] font-mono text-slate-500">
                  Source: {stat.source}
                </span>
              </div>
            ))}
          </div>

          {/* Who It's For & Format Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Who It's For */}
            <div className="lg:col-span-5 rounded-2xl border border-emerald-800/40 bg-[#1e7637] text-[#eaecf0] p-6 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Users className="h-4 w-4 text-[#eef3ef]" />
                <span className="text-[#eff1f5]">Who It's For</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#eef1f5] leading-relaxed">
                {currentToolkitData.whoItsFor}
              </p>
            </div>

            {/* Format */}
            <div className="lg:col-span-7 rounded-2xl border border-emerald-800/40 bg-[#1e7637] p-6 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Download className="h-4 w-4 text-[#f0f5f1]" />
                <span className="text-[#f0f1f3]">Format</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {currentToolkitData.format.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-[#edeff1] p-2.5 rounded-xl bg-[#1e7637] border border-emerald-800/60"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#eef3ef] shrink-0 mt-0.5" />
                    <span className="leading-snug text-[#edeff1]">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What You'll Walk Away With */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-700" />
              <span>What You'll Walk Away With</span>
            </h3>
            <p className="text-xs text-slate-600">
              Using this toolkit, you will be able to:
            </p>
            <div className="space-y-3">
              {currentToolkitData.whatYoullWalkAwayWith.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 shadow-xs"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#187935] text-white font-bold text-xs">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium pt-0.5">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included Table */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <FileText className="h-4 w-4 text-emerald-700" />
                <span>What's Included</span>
              </h3>
              <span className="text-[11px] font-semibold text-slate-500">
                5 Complete Practical Items
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-[#1e7637] text-[#f1f4f7] font-bold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="py-3 px-4 sm:px-6 w-1/3 bg-[#1e7637] text-[#e8eaee]">Item</th>
                      <th className="py-3 px-4 sm:px-6 bg-[#1e7637] text-[#f1f4f7]">What It Is</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {currentToolkitData.whatsIncluded.map((row) => (
                      <tr key={row.itemNumber} className="hover:bg-slate-50/80 transition">
                        <td className="py-3.5 px-4 sm:px-6 font-bold text-slate-900 align-top">
                          {row.itemNumber}. {row.item}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-slate-700 leading-relaxed align-top">
                          {row.whatItIs}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Why Binpack & Contact Information */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-emerald-700" />
                <span>Why Binpack</span>
              </h3>
              <div className="space-y-3 mt-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentToolkitData.whyBinpack.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Official Contact Footer Bar */}
            <div className="border-t border-slate-200/80 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <span className="font-bold text-slate-900">
                {currentToolkitData.contactInfo.brand}
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://${currentToolkitData.contactInfo.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-800 transition"
                >
                  <Globe className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{currentToolkitData.contactInfo.website}</span>
                </a>
                <a
                  href={`mailto:${currentToolkitData.contactInfo.email}`}
                  className="flex items-center gap-1.5 hover:text-emerald-800 transition"
                >
                  <Mail className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{currentToolkitData.contactInfo.email}</span>
                </a>
                <a
                  href={`tel:${currentToolkitData.contactInfo.phone}`}
                  className="flex items-center gap-1.5 hover:text-emerald-800 transition"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{currentToolkitData.contactInfo.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                onClick={handleScrollToEnrollment}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#187935] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#135f29] transition shadow-md"
              >
                <span>View Full Course Package Below</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                onClick={handleDownloadToolkitExcerpt}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4 text-emerald-700" />
                <span>Download Sample Toolkit Guide (PDF)</span>
              </button>
            </div>

            <button
              onClick={handleOpenCourse}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
            >
              <span>Explore Full Programme Package Instead</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
