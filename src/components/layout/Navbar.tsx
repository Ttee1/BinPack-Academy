import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import {
  ShoppingBag,
  Bell,
  Sparkles,
  Calendar,
  BookOpen,
  User,
  ChevronDown,
  Menu,
  X,
  LogIn,
  UserPlus,
  LogOut,
  GraduationCap,
  Award,
  Truck,
  Building2,
  Briefcase,
  Smartphone,
  Layers,
  ArrowRight,
  Globe2,
  ChevronRight
} from 'lucide-react';
import { NotificationDropdown } from '../common/NotificationDropdown';
import { GooeySearchInput } from '../ui/GooeySearchInput';

const dropdownExpandVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: -8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      damping: 24,
      stiffness: 360,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.93,
    y: -6,
    transition: {
      duration: 0.15,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    cartItemCount,
    setIsCartOpen,
    openAuthModal,
    hasProfile,
    logout,
    user,
    notifications
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);

  const isAuthenticated = hasProfile;
  const unreadNotifs = (notifications || []).filter((n) => !n?.isRead).length;

  const getInitials = (name?: string) => {
    if (!name || !name.trim()) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // Determine if currently in the Academy sub-system
  const isAcademySection = [
    'academy',
    'courses',
    'course-detail',
    'events',
    'event-detail',
    'dashboard',
    'my-events',
    'profile',
    'player',
    'checkout'
  ].includes(activeView);

  const mainSiteNavLinks = [
    { label: 'Home', view: 'home' },
    { label: 'About Us', view: 'about' },
    { label: 'Sustainability', view: 'sustainability' },
    {
      label: 'Solutions',
      isDropdown: true,
      items: [
        { label: 'BinpackR (Residents)', view: 'binpackr', icon: Smartphone, desc: 'On-demand home waste pickups & rewards' },
        { label: 'BinpackM (Municipalities)', view: 'binpackm', icon: Building2, desc: 'IoT smart sensors & AI fleet routing' },
        { label: 'BinpackE (Enterprises)', view: 'binpacke', icon: Briefcase, desc: 'ESG reporting & Scope 3 carbon accounting' },
        { label: 'Driver & Hauler Hub', view: 'driver-hub', icon: Truck, desc: 'Driver registration & real-time payouts' }
      ]
    },
    { label: 'Driver Hub', view: 'driver-hub' },
    { label: 'Contact Us', view: 'contact' }
  ];

  const academyNavLinks = [
    { label: 'Academy Overview', view: 'academy' },
    { label: 'Certified Courses', view: 'courses' },
    { label: 'Events & Summits', view: 'events' },
    ...(isAuthenticated
      ? [
          { label: 'My Learning', view: 'dashboard' },
          { label: 'Tickets', view: 'my-events' }
        ]
      : [])
  ];

  return (
    <>
      {/* Top Corporate Announcement Bar (Authentic Binpack Brand) */}
      <div className="w-full bg-[#187b2e] text-white text-[11px] font-medium border-b border-black/10 selection:bg-[#229938]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-white/20 text-[#a5f8a0] text-[10px]">
              🌱
            </span>
            <span className="font-bold text-white">Binpack</span>
            <span className="text-[#a5f8a0]">•</span>
            <span className="hidden sm:inline text-white/95">
              Waste is a resource, not a burden.
            </span>
          </div>

          <div className="flex items-center gap-4 text-[10px]">
            {isAcademySection ? (
              <button
                onClick={() => setActiveView('home')}
                className="inline-flex items-center gap-1.5 text-[#a5f8a0] hover:text-white font-bold transition cursor-pointer"
              >
                <span>← Return to Binpack Corporate Site</span>
              </button>
            ) : (
              <button
                onClick={() => setActiveView('academy')}
                className="inline-flex items-center gap-1.5 text-[#a5f8a0] hover:text-white font-bold transition cursor-pointer"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Visit Binpack Academy & LMS Portal →</span>
              </button>
            )}
          </div>
        </div>
      </div>
      {/* Strategic Multi-Color Brand Horizon Ribbon */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#229938] via-[#FFD100] via-[#F37021] via-[#E6007E] via-[#009FE3] to-[#229938] opacity-90" />

      {/* Main Header Bar */}
      <header
        id="global-header"
        className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-all shadow-xs"
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo & Main Navigation */}
          <div className="flex items-center gap-3 lg:gap-4 xl:gap-6">
            {/* Logo - clean icon without the redundant text */}
            <button
              id="navbar-logo-btn"
              onClick={() => {
                setActiveView('home');
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center text-left group focus:outline-hidden shrink-0 cursor-pointer"
              aria-label="Binpack Home"
            >
              <img
                src="/assets/aistudio/Binpack-Logo-For-Dev-150px-x-150px.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    'https://binpack.co.za/wp-content/uploads/2026/01/Binpack-Logo-For-Dev-150px-x-150px.png';
                }}
                alt="Binpack"
                referrerPolicy="no-referrer"
                className="h-10 w-10 sm:h-11 sm:w-11 object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </button>

            {/* Desktop Navigation Links - spaced nicely */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
              {!isAcademySection ? (
                // Main Site Navigation
                <>
                  <button
                    onClick={() => setActiveView('home')}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                      activeView === 'home'
                        ? 'text-white bg-[#229938] shadow-xs'
                        : 'text-slate-700 hover:text-[#229938] hover:bg-[#f0faf3]'
                    }`}
                  >
                    Home
                  </button>

                  <button
                    onClick={() => setActiveView('about')}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                      activeView === 'about'
                        ? 'text-white bg-[#229938] shadow-xs'
                        : 'text-slate-700 hover:text-[#229938] hover:bg-[#f0faf3]'
                    }`}
                  >
                    About Us
                  </button>

                  <button
                    onClick={() => setActiveView('sustainability')}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                      activeView === 'sustainability'
                        ? 'text-white bg-[#229938] shadow-xs'
                        : 'text-slate-700 hover:text-[#229938] hover:bg-[#f0faf3]'
                    }`}
                  >
                    Sustainability
                  </button>

                  {/* Solutions Dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => setIsSolutionsOpen(true)}
                    onMouseLeave={() => setIsSolutionsOpen(false)}
                  >
                    <button
                      className={`flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                        ['binpackr', 'binpackm', 'binpacke'].includes(activeView)
                          ? 'text-white bg-[#229938] shadow-xs'
                          : 'text-slate-700 hover:text-[#229938] hover:bg-[#f0faf3]'
                      }`}
                    >
                      <span>Solutions</span>
                      <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                    </button>

                    <AnimatePresence>
                      {isSolutionsOpen && (
                        <motion.div
                          variants={dropdownExpandVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="absolute top-full left-0 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50 origin-top-left"
                        >
                          <button
                            onClick={() => {
                              setActiveView('binpackr');
                              setIsSolutionsOpen(false);
                            }}
                            className="group flex items-start gap-3 rounded-xl p-2.5 text-left hover:bg-emerald-50/80 transition w-full cursor-pointer"
                          >
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/90 shadow-2xs p-1 shrink-0 mt-0.5 overflow-hidden group-hover:scale-105 transition-transform">
                              <img
                                src="/assets/logos/binpack-r.png"
                                alt="BinpackR Logo"
                                className="h-full w-full object-contain"
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/binpackr-logo.png';
                                }}
                              />
                            </div>
                            <div>
                              <span className="text-xs font-bold text-slate-900 group-hover:text-[#229938] transition-colors block">BinpackR</span>
                              <span className="text-[11px] text-slate-500 leading-tight block">
                                For Residents &amp; Small Businesses
                              </span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              setActiveView('binpackm');
                              setIsSolutionsOpen(false);
                            }}
                            className="group flex items-start gap-3 rounded-xl p-2.5 text-left hover:bg-emerald-50/80 transition w-full cursor-pointer"
                          >
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/90 shadow-2xs p-1 shrink-0 mt-0.5 overflow-hidden group-hover:scale-105 transition-transform">
                              <img
                                src="/assets/logos/binpack-m.png"
                                alt="BinpackM Logo"
                                className="h-full w-full object-contain"
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/binpackm-logo.png';
                                }}
                              />
                            </div>
                            <div>
                              <span className="text-xs font-bold text-slate-900 group-hover:text-[#229938] transition-colors block">BinpackM</span>
                              <span className="text-[11px] text-slate-500 leading-tight block">
                                Municipalities &amp; Smart Cities
                              </span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              setActiveView('binpacke');
                              setIsSolutionsOpen(false);
                            }}
                            className="group flex items-start gap-3 rounded-xl p-2.5 text-left hover:bg-emerald-50/80 transition w-full cursor-pointer"
                          >
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/90 shadow-2xs p-1 shrink-0 mt-0.5 overflow-hidden group-hover:scale-105 transition-transform">
                              <img
                                src="/assets/logos/binpack-e.png"
                                alt="BinpackE Logo"
                                className="h-full w-full object-contain"
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/binpacke-logo.png';
                                }}
                              />
                            </div>
                            <div>
                              <span className="text-xs font-bold text-slate-900 group-hover:text-[#229938] transition-colors block">BinpackE</span>
                              <span className="text-[11px] text-slate-500 leading-tight block">
                                Commercial Enterprises &amp; ESG
                              </span>
                            </div>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    onClick={() => setActiveView('driver-hub')}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                      activeView === 'driver-hub'
                        ? 'text-white bg-[#229938] shadow-xs'
                        : 'text-slate-700 hover:text-[#229938] hover:bg-[#f0faf3]'
                    }`}
                  >
                    Driver Hub
                  </button>

                  <button
                    onClick={() => setActiveView('contact')}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                      activeView === 'contact'
                        ? 'text-white bg-[#229938] shadow-xs'
                        : 'text-slate-700 hover:text-[#229938] hover:bg-[#f0faf3]'
                    }`}
                  >
                    Contact Us
                  </button>

                  {/* Special Highlighted Academy Tab */}
                  <button
                    id="nav-academy-pill"
                    onClick={() => setActiveView('academy')}
                    className="ml-1.5 xl:ml-2 inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-600 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-900 hover:bg-[#229938] hover:text-white transition shadow-2xs cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <GraduationCap className="h-3.5 w-3.5 text-[#229938] group-hover:text-white" />
                    <span>Binpack Academy</span>
                    <span className="rounded-full bg-emerald-200 px-1.5 py-0.2 text-[9px] text-emerald-950 font-extrabold uppercase">
                      LMS
                    </span>
                  </button>
                </>
              ) : (
                // Academy Portal Navigation
                <>
                  {academyNavLinks.map((link) => {
                    const isActive = activeView === link.view;
                    return (
                      <button
                        key={link.label}
                        onClick={() => setActiveView(link.view)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'text-white bg-[#229938] shadow-xs'
                            : 'text-slate-700 hover:text-[#229938] hover:bg-[#f0faf3]'
                        }`}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </>
              )}
            </nav>
          </div>

          {/* Right Action Controls - anchored to the far right with generous space */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 ml-auto pl-4 sm:pl-6 lg:pl-10 xl:pl-14">
            {/* Aceternity Gooey Search Input */}
            <div className="hidden sm:block">
              <GooeySearchInput />
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                id="navbar-notifications-btn"
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                title="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#229938] text-[10px] font-bold text-white shadow-xs">
                    {unreadNotifs}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {isNotifOpen && <NotificationDropdown onClose={() => setIsNotifOpen(false)} />}
              </AnimatePresence>
            </div>

            {/* Shopping Cart Button */}
            <button
              id="navbar-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition cursor-pointer"
              title="Cart & Tickets"
            >
              <ShoppingBag className="h-4 w-4 text-[#229938]" />
              {cartItemCount > 0 && (
                <span className="rounded-full bg-[#229938] px-1.5 py-0.2 text-[10px] font-bold text-white">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth Control - formatted to show profile pic and name or initials */}
            <div className="flex items-center">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    id="navbar-user-menu-btn"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 px-2.5 hover:border-emerald-300 hover:bg-slate-50 transition shadow-2xs cursor-pointer"
                    title={user?.name || 'My Profile'}
                  >
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user?.name || 'User'}
                        referrerPolicy="no-referrer"
                        className="h-7 w-7 rounded-full object-cover border border-emerald-500/20 shrink-0"
                        onError={(e) => {
                          (e.currentTarget as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-[#229938] font-bold text-xs shrink-0">
                        {getInitials(user?.name)}
                      </div>
                    )}
                    <span className="text-xs font-semibold text-slate-800 max-w-[110px] truncate">
                      {user?.name || getInitials(user?.name)}
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        id="navbar-user-dropdown"
                        variants={dropdownExpandVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl z-50 origin-top-right"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <div className="border-b border-slate-100 px-3 py-2.5">
                          <p className="text-xs font-bold text-slate-900 line-clamp-1">{user.name}</p>
                          <p className="text-[11px] text-slate-500 line-clamp-1">{user.email || 'Cloud Synced'}</p>
                        </div>

                        <div className="py-1 space-y-0.5">
                          <button
                            onClick={() => setActiveView('profile')}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 transition cursor-pointer"
                          >
                            <User className="h-3.5 w-3.5 text-[#229938]" />
                            <span>My Profile &amp; Settings</span>
                          </button>
                          <button
                            onClick={() => setActiveView('dashboard')}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 transition cursor-pointer"
                          >
                            <GraduationCap className="h-3.5 w-3.5 text-[#229938]" />
                            <span>Learner Dashboard</span>
                          </button>
                          <button
                            onClick={() => setActiveView('my-events')}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 transition cursor-pointer"
                          >
                            <Calendar className="h-3.5 w-3.5 text-[#229938]" />
                            <span>Event Passes &amp; Tickets</span>
                          </button>
                        </div>

                        <div className="border-t border-slate-100 pt-1">
                          <button
                            onClick={() => logout()}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          >
                            <LogOut className="h-3.5 w-3.5 text-rose-500" />
                            <span>Log Out</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    id="navbar-login-btn"
                    onClick={() => openAuthModal('signin')}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition shadow-2xs cursor-pointer"
                  >
                    <LogIn className="h-3.5 w-3.5 text-[#229938]" />
                    <span>Log In</span>
                  </button>
                  <button
                    id="navbar-create-profile-btn"
                    onClick={() => openAuthModal('signup')}
                    className="flex items-center gap-1.5 rounded-xl bg-[#229938] px-4 py-2 text-xs font-bold text-white hover:bg-[#1b7f2e] transition shadow-xs cursor-pointer"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Register</span>
                    <span className="sm:hidden">Join</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden rounded-xl p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5 text-slate-800" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, scaleY: 0.94 }}
              animate={{ opacity: 1, height: 'auto', scaleY: 1 }}
              exit={{ opacity: 0, height: 0, scaleY: 0.94 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg overflow-hidden origin-top"
            >
              {/* Mobile Search */}
              <div className="pb-2">
                <GooeySearchInput />
              </div>

              {/* Section Switcher in Mobile */}
              <div className="flex rounded-xl bg-slate-100 p-1 mb-3">
                <button
                  onClick={() => {
                    setActiveView('home');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                    !isAcademySection ? 'bg-white text-[#229938] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Binpack Corporate
                </button>
                <button
                  onClick={() => {
                    setActiveView('academy');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                    isAcademySection ? 'bg-[#229938] text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Binpack Academy
                </button>
              </div>

              {/* Links */}
              {!isAcademySection ? (
                <div className="space-y-1">
                  {[
                    { label: 'Home', view: 'home' },
                    { label: 'About Us', view: 'about' },
                    { label: 'Sustainability', view: 'sustainability' },
                    { label: 'BinpackR (Residents)', view: 'binpackr' },
                    { label: 'BinpackM (Municipalities)', view: 'binpackm' },
                    { label: 'BinpackE (Enterprises)', view: 'binpacke' },
                    { label: 'Driver Hub & Registration', view: 'driver-hub' },
                    { label: 'Contact Us', view: 'contact' }
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        setActiveView(item.view);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold ${
                        activeView === item.view
                          ? 'bg-emerald-50 text-[#229938] font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-1">
                  {academyNavLinks.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        setActiveView(item.view);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold ${
                        activeView === item.view
                          ? 'bg-emerald-50 text-[#229938] font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Academy Sub-header Breadcrumb Bar (when inside Academy section) */}
      {isAcademySection && (
        <div className="bg-[#f0f6f0] border-b border-emerald-200/70 py-2.5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveView('home')}
                className="text-slate-600 hover:text-[#229938] font-medium transition cursor-pointer"
              >
                Binpack
              </button>
              <span className="text-slate-400">/</span>
              <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#229938]" />
                Binpack Academy
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveView('courses')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                  activeView === 'courses' ? 'bg-[#229938] text-white shadow-2xs' : 'text-slate-700 hover:bg-emerald-100/60'
                }`}
              >
                All Courses (12+)
              </button>
              <button
                onClick={() => setActiveView('events')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                  activeView === 'events' ? 'bg-[#229938] text-white shadow-2xs' : 'text-slate-700 hover:bg-emerald-100/60'
                }`}
              >
                Field Workshops & Summits
              </button>
              {isAuthenticated && (
                <button
                  onClick={() => setActiveView('dashboard')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                    activeView === 'dashboard' ? 'bg-[#229938] text-white shadow-2xs' : 'text-slate-700 hover:bg-emerald-100/60'
                  }`}
                >
                  My Progress
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
