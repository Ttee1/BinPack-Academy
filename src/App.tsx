/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Main Site Pages (Faithful recreation of https://binpack.co.za/)
import { MainSiteHome } from './components/mainsite/MainSiteHome';
import { AboutUsPage } from './components/mainsite/AboutUsPage';
import { SustainabilityPage } from './components/mainsite/SustainabilityPage';
import { BinpackRPage } from './components/mainsite/BinpackRPage';
import { BinpackMPage } from './components/mainsite/BinpackMPage';
import { BinpackEPage } from './components/mainsite/BinpackEPage';
import { DriverHubPage } from './components/mainsite/DriverHubPage';
import { ContactUsPage } from './components/mainsite/ContactUsPage';

// Academy Platform Pages (Housed inside Binpack)
import { Hero } from './components/home/Hero';
import { FeaturedTraining } from './components/home/FeaturedTraining';
import { HomeEventSpotlight } from './components/home/HomeEventSpotlight';
import { CoursesPage } from './components/courses/CoursesPage';
import { CourseDetailPage } from './components/courses/CourseDetailPage';
import { EventsPage } from './components/events/EventsPage';
import { EventDetailPage } from './components/events/EventDetailPage';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { CoursePlayer } from './components/lms/CoursePlayer';
import { LearnerDashboard } from './components/dashboard/LearnerDashboard';
import { MyEventsPage } from './components/events/MyEventsPage';
import { UserProfilePage } from './components/profile/UserProfilePage';

// Modals & Shared Overlays
import { CartDrawer } from './components/cart/CartDrawer';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { AuthModal } from './components/auth/AuthModal';
import { ToastAlert } from './components/common/ToastAlert';
import { ScrollProgressBar } from './components/common/ScrollReveal';
import { TicketPassModal } from './components/tickets/TicketPassModal';
import { ProfileRequiredGate } from './components/common/ProfileRequiredGate';

const AppContent: React.FC = () => {
  const { activeView, setActiveView, activeTicketModal, setActiveTicketModal, hasProfile, openAuthModal } = useApp();

  // Scroll to top instantly whenever activeView switches without disorienting smooth-scroll drift
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeView]);

  // Public views that guests can freely access without profile creation
  const publicViews = [
    'home',
    'about',
    'sustainability',
    'binpackr',
    'binpackm',
    'binpacke',
    'driver-hub',
    'contact',
    'academy',
    'courses',
    'course-detail',
    'events',
    'event-detail'
  ];

  const requiresAuth = !publicViews.includes(activeView) && !hasProfile;

  // Prompt for profile only when attempting to access user-specific learning or ticketing hubs
  useEffect(() => {
    if (requiresAuth) {
      const promptText =
        activeView === 'checkout'
          ? 'Create a profile to complete your enrolment and claim certified tickets.'
          : activeView === 'dashboard'
          ? 'Log in or create a profile to track your course progress and certificates.'
          : activeView === 'my-events'
          ? 'Log in to view your verified digital passes and ticket QR codes.'
          : 'Please create a profile or log in to access this area.';

      openAuthModal('signup', promptText);
    }
  }, [activeView, requiresAuth]);

  // When inside the Course Player, show dedicated distraction-free workspace
  if (activeView === 'player' || activeView === 'course-player') {
    if (!hasProfile) {
      return (
        <div className="min-h-screen flex flex-col bg-[#edf1ed] text-slate-900 selection:bg-[#229938] selection:text-white font-sans">
          <Navbar />
          <main className="flex-1">
            <ProfileRequiredGate targetView={activeView} />
          </main>
          <Footer />
          <ToastAlert />
          <GlobalSearchModal />
          <AuthModal />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#edf1ed] text-slate-900 selection:bg-[#229938] selection:text-white font-sans">
        <CoursePlayer />
        <ToastAlert />
        <GlobalSearchModal />
        <AuthModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#edf1ed] text-slate-900 selection:bg-[#229938] selection:text-white font-sans">
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-1 overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12, ease: 'easeOut' }}
          >
            {/* Main Corporate Site Pages (binpack.co.za) */}
            {activeView === 'home' && <MainSiteHome />}
            {activeView === 'about' && <AboutUsPage />}
            {activeView === 'sustainability' && <SustainabilityPage />}
            {activeView === 'binpackr' && <BinpackRPage />}
            {activeView === 'binpackm' && <BinpackMPage />}
            {activeView === 'binpacke' && <BinpackEPage />}
            {activeView === 'driver-hub' && <DriverHubPage />}
            {activeView === 'contact' && <ContactUsPage />}

            {/* Binpack Academy Platform (Housed inside Binpack) */}
            {activeView === 'academy' && (
              <>
                <Hero />
                <FeaturedTraining />
                <HomeEventSpotlight />
              </>
            )}
            {activeView === 'courses' && <CoursesPage />}
            {activeView === 'course-detail' && <CourseDetailPage />}
            {activeView === 'events' && <EventsPage />}
            {activeView === 'event-detail' && <EventDetailPage />}

            {/* Authenticated / Gated User Views */}
            {requiresAuth ? (
              <ProfileRequiredGate targetView={activeView} />
            ) : (
              <>
                {activeView === 'checkout' && <CheckoutPage />}
                {activeView === 'dashboard' && <LearnerDashboard />}
                {activeView === 'my-events' && <MyEventsPage />}
                {activeView === 'profile' && <UserProfilePage />}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <GlobalSearchModal />
      <AuthModal />
      <ToastAlert />
      {activeTicketModal && (
        <TicketPassModal
          ticket={activeTicketModal}
          onClose={() => setActiveTicketModal(null)}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
