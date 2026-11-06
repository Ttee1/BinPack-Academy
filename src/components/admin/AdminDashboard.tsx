import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, FormatBadge } from '../common/FormatBadge';
import {
  TrendingUp,
  Users,
  Ticket,
  BookOpen,
  Award,
  Plus,
  BarChart3,
  Calendar,
  Layers,
  CheckCircle2,
  Settings,
  DollarSign,
  ArrowUpRight,
  Sparkles,
  Eye,
  Trash2
} from 'lucide-react';
import { Course, TrainingEvent } from '../../types';

export const AdminDashboard: React.FC = () => {
  const {
    courses,
    events,
    showToast,
    setActiveView,
    setSelectedCourseId,
    setSelectedEventId,
    deleteCourse,
    addCourse
  } = useApp();
  const [adminTab, setAdminTab] = useState<'overview' | 'courses' | 'events' | 'learners'>('overview');

  // Modal states for creating course or event
  const [isCreateCourseOpen, setIsCreateCourseOpen] = useState(false);
  const [isCreateEventOpen, setIsCreateEventOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState<Course | null>(null);

  // New course form
  const [newCourse, setNewCourse] = useState({
    title: '',
    category: 'Circular Economy & Zero Waste',
    format: 'reading' as any,
    price: 1850,
    description: '',
    supportedFormats: ['reading'] as string[]
  });

  // New event form
  const [newEvent, setNewEvent] = useState({
    title: '',
    city: 'Johannesburg',
    venue: 'Sandton Convention Centre',
    date: '28 May 2026',
    format: 'in-person' as any,
    price: 999
  });

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.title.trim()) return;
    const title = newCourse.title.trim();
    const created: Course = {
      id: `course-${Date.now()}`,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      shortDescription: newCourse.description.trim() || 'Comprehensive professional masterclass.',
      description: newCourse.description.trim() || 'Comprehensive executive professional certification masterclass.',
      price: Number(newCourse.price) || 999,
      coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60',
      instructor: {
        id: 'inst-faculty',
        name: 'Binpack Faculty',
        avatar: '/profile_pic.jpg',
        role: 'Senior Master Instructor',
        bio: 'Binpack Academy Certified Faculty',
        rating: 4.9,
        studentsCount: 1200,
        coursesCount: 5
      },
      durationHours: 16,
      level: 'Intermediate',
      category: (newCourse.category as any) || 'Marketing',
      format: newCourse.format,
      learnersCount: 0,
      rating: 5.0,
      reviewCount: 0,
      outcomes: ['Industry-recognized certification', 'Practical hands-on framework mastery'],
      modules: [],
      reviews: [],
      venue: 'Binpack Innovation Hub, Sandton',
      address: '160 Rivonia Road, Sandton, Johannesburg',
      locationCity: 'Johannesburg',
      date: 'Flexible Schedule',
      time: 'Self-Paced / Saturday Sessions',
      ticketTypes: []
    };
    addCourse(created);
    setIsCreateCourseOpen(false);
    setNewCourse({
      title: '',
      category: 'Circular Economy & Zero Waste',
      format: 'reading' as any,
      price: 1850,
      description: '',
      supportedFormats: ['reading']
    });
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Event Created', `"${newEvent.title}" summit opened for ticket sales!`, 'success');
    setIsCreateEventOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header with Provider Badge & Create Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 uppercase tracking-wider mb-1">
              <Sparkles className="h-3.5 w-3.5" />
              <span>TRAINING PROVIDER & HOST PORTAL</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Executive Provider Dashboard
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage online curriculum masterclasses, live summit registrations, and ticketing revenue.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCreateCourseOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Create Course</span>
            </button>

            <button
              onClick={() => setIsCreateEventOpen(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Host Event</span>
            </button>
          </div>
        </div>

        {/* Overview Financial Metrics Grid (Prompt Section 37) */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Total Net Revenue</span>
            <span className="text-2xl font-black text-emerald-700 block font-mono">
              R384 500
            </span>
            <span className="text-[10px] text-emerald-700 flex items-center gap-1 font-semibold">
              <TrendingUp className="h-3 w-3" /> +24% vs last month
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Active Enrolments</span>
            <span className="text-2xl font-black text-slate-900 block">1 248</span>
            <span className="text-[10px] text-slate-500">across 6 tracks</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Event Tickets Sold</span>
            <span className="text-2xl font-black text-blue-700 block">412</span>
            <span className="text-[10px] text-blue-700 font-semibold">89% venue capacity</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Completion Rate</span>
            <span className="text-2xl font-black text-purple-700 block">78.4%</span>
            <span className="text-[10px] text-purple-700 font-semibold">High engagement</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Average Rating</span>
            <span className="text-2xl font-black text-amber-700 block">4.9 / 5</span>
            <span className="text-[10px] text-slate-500">380+ verified reviews</span>
          </div>
        </div>

        {/* Tab Switcher (Overview, Courses, Events, Learners) */}
        <div className="flex border-b border-slate-200 gap-6 text-xs font-bold">
          <button
            onClick={() => setAdminTab('overview')}
            className={`pb-3 transition ${
              adminTab === 'overview'
                ? 'text-emerald-700 border-b-2 border-emerald-700'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Analytics & Revenue
          </button>
          <button
            onClick={() => setAdminTab('courses')}
            className={`pb-3 transition ${
              adminTab === 'courses'
                ? 'text-emerald-700 border-b-2 border-emerald-700'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Manage Courses ({courses.length})
          </button>
          <button
            onClick={() => setAdminTab('events')}
            className={`pb-3 transition ${
              adminTab === 'events'
                ? 'text-emerald-700 border-b-2 border-emerald-700'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Manage Events & Tickets ({events.length})
          </button>
          <button
            onClick={() => setAdminTab('learners')}
            className={`pb-3 transition ${
              adminTab === 'learners'
                ? 'text-emerald-700 border-b-2 border-emerald-700'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Enrolled Delegates & Learners
          </button>
        </div>

        {/* TAB 1: ANALYTICS & REVENUE */}
        {adminTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Revenue breakdown by format */}
              <div className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 space-y-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Monthly Revenue Inflow by Delivery Channel
                    </h3>
                    <p className="text-xs text-slate-500">
                      Jan 2026 – Jun 2026 performance across self-paced & live tickets
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-700">2026 YTD</span>
                </div>

                {/* Visual Bar Chart */}
                <div className="space-y-4 pt-2">
                  {[
                    { month: 'Jan', online: 35000, inPerson: 42000, total: 77000 },
                    { month: 'Feb', online: 48000, inPerson: 58000, total: 106000 },
                    { month: 'Mar', online: 52000, inPerson: 69000, total: 121000 },
                    { month: 'Apr', online: 61000, inPerson: 78000, total: 139000 }
                  ].map((m) => (
                    <div key={m.month} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-700">{m.month} 2026</span>
                        <span className="text-emerald-700 font-mono">{formatCurrency(m.total)}</span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden flex">
                        <div
                          className="bg-emerald-700 h-full"
                          style={{ width: `${(m.online / m.total) * 100}%` }}
                          title="Online Courses"
                        />
                        <div
                          className="bg-blue-600 h-full"
                          style={{ width: `${(m.inPerson / m.total) * 100}%` }}
                          title="Physical Summit Tickets"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-6 border-t border-slate-100 pt-4 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-700" />
                    <span className="text-slate-600">Online Courses (44%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    <span className="text-slate-600">Physical / Hybrid Summits (56%)</span>
                  </div>
                </div>
              </div>

              {/* Top performing programs */}
              <div className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900">Top Grossing Curricula</h3>
                
                <div className="space-y-3 text-xs">
                  {courses.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-400">
                      No active courses published
                    </div>
                  ) : (
                    courses.slice(0, 4).map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                      >
                        <div className="min-w-0 pr-2">
                          <span className="font-bold text-slate-900 truncate block">{c.title}</span>
                          <span className="text-[11px] text-slate-500">
                            {(c.learnersCount ?? 0).toLocaleString()} enrolled
                          </span>
                        </div>
                        <span className="font-mono font-bold text-emerald-700 shrink-0">
                          {formatCurrency(c.price * 140)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: MANAGE COURSES */}
        {adminTab === 'courses' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-slate-900">Curriculum & Course Catalogue</h2>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                    {courses.length} {courses.length === 1 ? 'Course' : 'Courses'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Publish new training masterclasses, inspect enrollment figures, or remove outdated courses.
                </p>
              </div>

              <button
                onClick={() => setIsCreateCourseOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-xs self-start sm:self-auto"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Publish Course</span>
              </button>
            </div>

            {courses.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-3 shadow-xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 mx-auto">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">No Courses in the Catalogue</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  All courses have been deleted. You can publish a new executive masterclass at any time.
                </p>
                <button
                  onClick={() => setIsCreateCourseOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-xs"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create Course</span>
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold">
                    <tr>
                      <th className="p-4">Course</th>
                      <th className="p-4">Format</th>
                      <th className="p-4">Modules</th>
                      <th className="p-4">Enrolled</th>
                      <th className="p-4">Price</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {courses.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/70 transition">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={c.coverImage}
                              alt=""
                              className="h-10 w-12 rounded-lg object-cover border border-slate-200 shrink-0"
                            />
                            <div className="min-w-0">
                              <span className="font-bold text-slate-900 block truncate max-w-xs">{c.title}</span>
                              <span className="text-[11px] text-slate-500">{c.instructor?.name || 'Binpack Instructor'}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <FormatBadge format={c.format} size="sm" />
                        </td>
                        <td className="p-4 text-slate-600">{c.modules?.length || 0} Modules</td>
                        <td className="p-4 font-mono font-semibold text-slate-700">
                          {(c.learnersCount ?? 0).toLocaleString()}
                        </td>
                        <td className="p-4 font-mono font-bold text-emerald-700">
                          {formatCurrency(c.price)}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setSelectedCourseId(c.id);
                                setActiveView('course-detail');
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-slate-700 hover:bg-slate-100 font-medium transition"
                              title="View live course details"
                            >
                              <Eye className="h-3.5 w-3.5 text-slate-500" />
                              <span>View</span>
                            </button>
                            <button
                              onClick={() => setCourseToDelete(c)}
                              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/70 px-2.5 py-1 text-rose-700 hover:bg-rose-100 hover:border-rose-300 font-medium transition"
                              title={`Delete ${c.title}`}
                            >
                              <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MANAGE EVENTS */}
        {adminTab === 'events' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((e) => (
                <div
                  key={e.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <FormatBadge format={e.format} size="sm" />
                      <h4 className="text-sm font-bold text-slate-900 mt-1.5">{e.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        📅 {e.date} • {e.venue}, {e.locationCity}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Ticket Tiers Live
                    </span>
                    {e.ticketTypes.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between text-xs bg-slate-50 border border-slate-200 p-2 rounded-xl"
                      >
                        <span className="font-semibold text-slate-800">{t.name} Ticket</span>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500">{t.availableTickets} available</span>
                          <span className="font-mono font-bold text-emerald-700">
                            {formatCurrency(t.price)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => {
                        setSelectedEventId(e.id);
                        setActiveView('event-detail');
                      }}
                      className="text-xs font-bold text-emerald-700 hover:underline"
                    >
                      View Live Event Page →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: LEARNERS LIST */}
        {adminTab === 'learners' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Recent Enrolled Delegates & Learners</h3>
              <span className="text-xs text-slate-500">Showing 5 most recent registrations</span>
            </div>

            <div className="divide-y divide-slate-100">
              {[
                { name: 'Tebogo Ndlovu', course: 'Digital Marketing & Growth', progress: 65, cert: 'In Progress' },
                { name: 'Sipho Khumalo', course: 'Executive Leadership Masterclass', progress: 100, cert: 'Issued' },
                { name: 'Amina Yusuf', course: 'Generative AI Applications', progress: 40, cert: 'In Progress' },
                { name: 'Liam van der Merwe', course: 'Financial Modeling & Valuation', progress: 85, cert: 'In Progress' },
                { name: 'Zanele Mthembu', course: 'UI/UX Design Systems', progress: 100, cert: 'Issued' }
              ].map((learner, i) => (
                <div key={i} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">{learner.name}</span>
                    <span className="text-slate-500">{learner.course}</span>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="text-slate-500 block text-[11px]">Course Progress</span>
                      <span className="font-mono font-bold text-emerald-700">{learner.progress}%</span>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        learner.cert === 'Issued'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {learner.cert}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CREATE COURSE DIALOG MODAL */}
        {isCreateCourseOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Create New Practitioner Course</h2>
              
              <form onSubmit={handleCreateCourse} className="space-y-3 text-xs">
                <div>
                  <label className="font-medium text-slate-700">Course Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Modern Fullstack AI Architecture"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-medium text-slate-700">Category</label>
                    <select
                      value={newCourse.category}
                      onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                    >
                      <option value="Circular Economy & Zero Waste">Circular Economy & Zero Waste</option>
                      <option value="Municipal Waste Transformation">Municipal Waste Transformation</option>
                      <option value="Policy, Governance & Compliance">Policy, Governance & Compliance</option>
                      <option value="Enterprise & Corporate ESG">Enterprise & Corporate ESG</option>
                      <option value="Community & Reclaimer Integration">Community & Reclaimer Integration</option>
                      <option value="Waste Logistics & Operations">Waste Logistics & Operations</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-slate-700">Format</label>
                    <select
                      value={newCourse.format}
                      onChange={(e) => setNewCourse({ ...newCourse, format: e.target.value as any })}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                    >
                      <option value="reading">Reading Format (Self-Paced Guide & Toolkit)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-medium text-slate-700">Enrolment Price (ZAR)</label>
                  <input
                    type="number"
                    value={newCourse.price}
                    onChange={(e) => setNewCourse({ ...newCourse, price: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="rounded-xl border border-amber-200/90 bg-amber-50/70 p-3.5 text-xs text-amber-950">
                  <div className="flex items-center gap-2 font-bold text-amber-900 mb-1">
                    <BookOpen className="h-4 w-4 text-amber-700 shrink-0" />
                    <span>Delivery Model: 100% Reading Format</span>
                  </div>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    Courses are delivered exclusively in reading format with comprehensive practitioner dossiers, downloadable templates (.xlsx, .docx), and structured assessment checkpoints.
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsCreateCourseOpen(false)}
                    className="rounded-xl px-4 py-2 text-slate-600 hover:text-slate-900 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-700 px-5 py-2 font-bold text-white hover:bg-emerald-800 transition shadow-sm"
                  >
                    Publish Course
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* CREATE EVENT DIALOG MODAL */}
        {isCreateEventOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Create Live Training Event & Tickets</h2>

              <form onSubmit={handleCreateEvent} className="space-y-3 text-xs">
                <div>
                  <label className="font-medium text-slate-700">Event Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. African AI Leaders Executive Summit"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-medium text-slate-700">City</label>
                    <input
                      type="text"
                      value={newEvent.city}
                      onChange={(e) => setNewEvent({ ...newEvent, city: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-700">Venue</label>
                    <input
                      type="text"
                      value={newEvent.venue}
                      onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsCreateEventOpen(false)}
                    className="rounded-xl px-4 py-2 text-slate-600 hover:text-slate-900 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-700 px-5 py-2 font-bold text-white hover:bg-emerald-800 transition shadow-sm"
                  >
                    Open Ticket Sales
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* DELETE COURSE CONFIRMATION MODAL */}
        {courseToDelete && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shrink-0 shadow-xs">
                  <Trash2 className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    Delete Course from Catalogue?
                  </h3>
                  <p className="text-xs text-slate-500">
                    This will permanently remove this course from the public marketplace and academy offerings.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={courseToDelete.coverImage}
                    alt=""
                    className="h-12 w-14 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-bold text-slate-900 block truncate">{courseToDelete.title}</span>
                    <span className="text-slate-500 block text-[11px] truncate">
                      {courseToDelete.instructor?.name || 'Binpack Instructor'} • {courseToDelete.modules?.length || 0} Modules
                    </span>
                    <span className="text-emerald-700 font-bold font-mono text-[11px]">
                      {formatCurrency(courseToDelete.price)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCourseToDelete(null)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteCourse(courseToDelete.id);
                    setCourseToDelete(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700 transition shadow-sm"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete Course</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
