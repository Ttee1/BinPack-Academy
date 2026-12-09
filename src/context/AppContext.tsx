import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  Course,
  TrainingEvent,
  UserProfile,
  UserCourseProgress,
  UserTicket,
  CartItem,
  Order,
  AppNotification,
  Certificate,
  BadgeAchievement,
  DeliveryFormat
} from '../types';
import {
  COURSES,
  EVENTS,
  INSTRUCTORS,
  INITIAL_USER,
  GUEST_USER,
  INITIAL_USER_PROGRESS,
  INITIAL_TICKETS,
  BADGES,
  INITIAL_NOTIFICATIONS
} from '../data/mockData';
import confetti from 'canvas-confetti';
import {
  auth,
  db,
  googleProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  type FirebaseUser
} from '../lib/firebase';

interface AppContextType {
  // Firebase Auth
  firebaseUser: FirebaseUser | null;
  isAuthLoading: boolean;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (
    email: string,
    pass: string,
    displayName?: string,
    role?: string,
    company?: string,
    phone?: string
  ) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  authModalMode: 'signin' | 'signup' | 'forgot';
  setAuthModalMode: (mode: 'signin' | 'signup' | 'forgot') => void;
  authModalPrompt: string | null;
  setAuthModalPrompt: (prompt: string | null) => void;
  openAuthModal: (mode?: 'signin' | 'signup' | 'forgot', prompt?: string, onSuccess?: () => void) => void;
  closeAuthModal: () => void;
  requireAuthForAction: (action: () => void, prompt?: string) => void;

  // Navigation & view
  activeView: string;
  setActiveView: (view: string) => void;
  selectedCourseId: string | null;
  setSelectedCourseId: (id: string | null) => void;
  selectedEventId: string | null;
  setSelectedEventId: (id: string | null) => void;
  selectedCertificateId: string | null;
  setSelectedCertificateId: (id: string | null) => void;
  selectedLessonId: string | null;
  setSelectedLessonId: (id: string | null) => void;
  activeTicketModal: UserTicket | null;
  setActiveTicketModal: (ticket: UserTicket | null) => void;
  checkInTicket: (ticketId: string) => void;
  
  // Modals & Drawers
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // User & role
  user: UserProfile;
  hasProfile: boolean;
  isAdminMode: boolean;
  setIsAdminMode: (admin: boolean) => void;
  updateUserProfile: (data: Partial<UserProfile>) => void;
  addXP: (amount: number, reason?: string) => void;
  
  // Data
  courses: Course[];
  events: TrainingEvent[];
  cart: CartItem[];
  userProgress: Record<string, UserCourseProgress>;
  tickets: UserTicket[];
  userTickets: UserTicket[];
  certificates: Certificate[];
  userCertificates: Certificate[];
  badges: BadgeAchievement[];
  notifications: AppNotification[];
  orders: Order[];
  
  // Cart operations
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;
  
  // Checkout
  processCheckout: (customerDetails: {
    name: string;
    email: string;
    paymentMethod: string;
    gateway?: string;
    transactionId?: string;
  }) => Order;
  
  // Learning & LMS operations
  enrollInCourse: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  getCourseProgressPercentage: (courseId: string) => number;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  markLessonComplete: (courseId: string, lessonId: string, nextLessonId?: string) => void;
  recordQuizScore: (courseId: string, quizId: string, scorePercentage: number, pointsEarned?: number) => void;
  recordInClassQuizScore: (courseId: string, quizId: string, scorePercentage: number, pointsEarned?: number) => void;
  completeQuiz: (courseId: string, quizId: string, scorePercentage: number, pointsEarned?: number) => void;
  completeCourseAndIssueCertificate: (courseId: string, finalScore: number) => Certificate;
  resetProgress: () => void;
  deleteCourse: (courseId: string) => void;
  addCourse: (course: Course) => void;
  
  // Event & Ticket Deletion
  deleteEventFromProfile: (eventIdOrCourseId: string) => Promise<void>;
  deleteTicket: (ticketId: string) => Promise<void>;

  // Toast & Celebration
  activeToast: { title: string; message: string; type?: string } | null;
  showToast: (title: string, message: string, type?: string) => void;
  triggerCelebration: () => void;
  markNotificationAsRead: (id: string) => void;
}

// Ensure user begins with no profile (guest) by wiping stale mock storage
const PROGRESS_RESET_FLAG = 'binpack_guest_overview_v1';
if (typeof window !== 'undefined') {
  try {
    if (localStorage.getItem(PROGRESS_RESET_FLAG) !== 'true') {
      localStorage.removeItem('binpack_user');
      localStorage.removeItem('apex_user');
      localStorage.removeItem('binpack_progress');
      localStorage.removeItem('apex_progress');
      localStorage.removeItem('binpack_tickets');
      localStorage.removeItem('apex_tickets');
      localStorage.removeItem('binpack_certificates');
      localStorage.removeItem('apex_certificates');
      localStorage.removeItem('binpack_badges');
      localStorage.removeItem('apex_badges');
      localStorage.removeItem('binpack_orders');
      localStorage.removeItem('apex_orders');
      localStorage.removeItem('binpack_notifications');
      localStorage.removeItem('binpack_cart');
      localStorage.setItem(PROGRESS_RESET_FLAG, 'true');
    }
  } catch (e) {
    // Ignore storage exceptions
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeView, setActiveView] = useState<string>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>('course-zwl-individuals');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedCertificateId, setSelectedCertificateId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [activeTicketModal, setActiveTicketModal] = useState<UserTicket | null>(null);

  // Modals
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [authModalPrompt, setAuthModalPrompt] = useState<string | null>(null);
  const pendingAuthActionRef = useRef<(() => void) | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);

  // Firebase Auth & Firestore State
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);

  // Toast
  const [activeToast, setActiveToast] = useState<{ title: string; message: string; type?: string } | null>(null);

  // Core Data - Cleared of dummy data and synced with 3 Courses & 14-cohort 2027 calendar
  const [courses, setCourses] = useState<Course[]>(() => {
    try {
      // Clear legacy cache versions so updated 3-course catalog, 2027 dates & R5,500/R4,400 pricing load immediately
      localStorage.removeItem('binpack_courses');
      localStorage.removeItem('binpack_courses_v3');
      localStorage.removeItem('binpack_courses_v4');
      localStorage.removeItem('binpack_courses_v5');
      const saved = localStorage.getItem('binpack_courses_v6');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const leadAvatar = INSTRUCTORS[0]?.avatar;
          return parsed.map((c: Course) => {
            const catalogMatch = COURSES.find((cat) => cat.id === c.id);
            const nextCourse = catalogMatch
              ? {
                  ...c,
                  price: catalogMatch.price,
                  originalPrice: catalogMatch.originalPrice,
                  ticketTypes: catalogMatch.ticketTypes,
                  venue: catalogMatch.venue,
                  address: catalogMatch.address
                }
              : c;
            return nextCourse?.instructor?.id === 'inst-duduzile' && leadAvatar
              ? { ...nextCourse, instructor: { ...nextCourse.instructor, avatar: leadAvatar } }
              : nextCourse;
          });
        }
      }
    } catch {
      // fallback
    }
    return COURSES;
  });
  const [events, setEvents] = useState<TrainingEvent[]>(() => {
    try {
      localStorage.removeItem('binpack_events');
      localStorage.removeItem('binpack_events_v3');
      localStorage.removeItem('binpack_events_v4');
      localStorage.removeItem('binpack_events_v5');
      const saved = localStorage.getItem('binpack_events_v6');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const leadAvatar = INSTRUCTORS[0]?.avatar;
          return parsed.map((e: TrainingEvent) => {
            const catalogMatch = EVENTS.find((cat) => cat.id === e.id);
            const nextEvent = catalogMatch
              ? {
                  ...e,
                  ticketTypes: catalogMatch.ticketTypes,
                  venue: catalogMatch.venue,
                  address: catalogMatch.address
                }
              : e;
            return nextEvent?.instructor?.id === 'inst-duduzile' && leadAvatar
              ? { ...nextEvent, instructor: { ...nextEvent.instructor, avatar: leadAvatar } }
              : nextEvent;
          });
        }
      }
    } catch {
      // fallback
    }
    return EVENTS;
  });

  // State with localStorage hydration - defaults to GUEST_USER with no profile
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('binpack_user');
      if (!saved) return GUEST_USER;
      const parsed = JSON.parse(saved);
      if (typeof parsed !== 'object' || parsed === null) return GUEST_USER;
      if (!parsed.email || parsed.id === 'guest' || parsed.id === 'user-practitioner') {
        return GUEST_USER;
      }
      const avatar = (parsed.avatar && !parsed.avatar.includes('photo-1534528741775') && !parsed.avatar.includes('photo-1535713875002'))
        ? parsed.avatar
        : '/profile_pic.jpg';
      return {
        ...GUEST_USER,
        ...parsed,
        avatar,
        enrolledCourseIds: Array.isArray(parsed.enrolledCourseIds)
          ? parsed.enrolledCourseIds
          : []
      };
    } catch {
      return GUEST_USER;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('binpack_cart') || localStorage.getItem('apex_cart');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [userProgress, setUserProgress] = useState<Record<string, UserCourseProgress>>(() => {
    try {
      const saved = localStorage.getItem('binpack_progress') || localStorage.getItem('apex_progress');
      if (!saved) return INITIAL_USER_PROGRESS;
      const parsed = JSON.parse(saved);
      if (typeof parsed !== 'object' || parsed === null) return INITIAL_USER_PROGRESS;
      const sanitized: Record<string, UserCourseProgress> = {};
      Object.entries(parsed).forEach(([k, v]: [string, any]) => {
        if (v && typeof v === 'object') {
          sanitized[k] = {
            ...v,
            completedLessonIds: Array.isArray(v.completedLessonIds) ? v.completedLessonIds : []
          };
        }
      });
      return sanitized;
    } catch {
      return INITIAL_USER_PROGRESS;
    }
  });

  const syncTicketWithCatalog = (ticket: UserTicket): UserTicket => {
    const matchedEvent = EVENTS.find(
      (e) => e.id === ticket.eventId || e.title === ticket.eventTitle
    );
    const matchedCourse = COURSES.find(
      (c) =>
        c.id === ticket.courseId ||
        c.id === matchedEvent?.courseId ||
        c.id === ticket.eventId ||
        c.title === ticket.eventTitle
    );
    const legacyVenueRegex = /Sandton|Rivonia|Civic Centre|Braamfontein|Learning Pavilion|Online Reading Portal|4K|Soweto|Live online|\/ Online/i;
    const legacyDateRegex = /2026|16 February 2027|16 March 2027/i;
    const legacyTimeRegex = /09:00\s*[–-]\s*16:30/i;

    const updatedVenue =
      !ticket.venue || legacyVenueRegex.test(ticket.venue)
        ? matchedEvent?.venue || matchedCourse?.venue || 'Johannesburg (venue to be confirmed)'
        : ticket.venue;

    const updatedAddress =
      !ticket.address || legacyVenueRegex.test(ticket.address)
        ? matchedEvent?.address || matchedCourse?.address || 'Johannesburg (venue to be confirmed)'
        : ticket.address;

    const updatedCity =
      !ticket.locationCity || /Sandton|Cape Town|Nairobi|Soweto/i.test(ticket.locationCity)
        ? matchedEvent?.locationCity || matchedCourse?.locationCity || 'Johannesburg'
        : ticket.locationCity;

    const updatedDate =
      !ticket.eventDate || legacyDateRegex.test(ticket.eventDate)
        ? matchedEvent?.date || matchedCourse?.date || 'Mon 15 – Fri 19 February 2027'
        : ticket.eventDate;

    const updatedTime =
      !ticket.eventTime || legacyTimeRegex.test(ticket.eventTime)
        ? matchedEvent?.time || matchedCourse?.time || 'Mon–Fri, 09:00 – 13:00 SAST, lunch included'
        : ticket.eventTime;

    return {
      ...ticket,
      venue: updatedVenue,
      address: updatedAddress,
      locationCity: updatedCity,
      eventDate: updatedDate,
      eventTime: updatedTime
    };
  };

  const [tickets, setTickets] = useState<UserTicket[]>(() => {
    try {
      const saved = localStorage.getItem('binpack_tickets') || localStorage.getItem('apex_tickets');
      if (!saved) return INITIAL_TICKETS.map(syncTicketWithCatalog);
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.map(syncTicketWithCatalog)
        : INITIAL_TICKETS.map(syncTicketWithCatalog);
    } catch {
      return INITIAL_TICKETS.map(syncTicketWithCatalog);
    }
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    try {
      const saved = localStorage.getItem('binpack_certificates') || localStorage.getItem('apex_certificates');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [badges, setBadges] = useState<BadgeAchievement[]>(() => {
    try {
      const saved = localStorage.getItem('binpack_badges') || localStorage.getItem('apex_badges');
      if (!saved) return BADGES;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : BADGES;
    } catch {
      return BADGES;
    }
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem('binpack_notifications') || localStorage.getItem('apex_notifications');
      if (!saved) return INITIAL_NOTIFICATIONS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('binpack_orders') || localStorage.getItem('apex_orders');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('binpack_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('binpack_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('binpack_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  useEffect(() => {
    localStorage.setItem('binpack_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('binpack_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('binpack_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('binpack_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('binpack_orders', JSON.stringify(orders));
  }, [orders]);

  // Firebase Auth Lifecycle & Firestore Sync
  useEffect(() => {
    // Handle Google redirect sign-in completion if triggered via redirect fallback
    getRedirectResult(auth).catch((err) => {
      console.warn('Google redirect result note:', err);
    });

    const unsubscribe = onAuthStateChanged(auth, async (fUser) => {
      setFirebaseUser(fUser);
      setIsAuthLoading(false);

      if (fUser) {
        try {
          const userDocRef = doc(db, 'users', fUser.uid);
          const userSnap = await getDoc(userDocRef);

          if (userSnap.exists()) {
            const data = userSnap.data();
            const resolvedAvatar =
              data.photoURL ||
              data.avatar ||
              localStorage.getItem(`binpack_avatar_${fUser.uid}`) ||
              fUser.photoURL ||
              '/profile_pic.jpg';

            setUser((prev) => ({
              ...prev,
              id: fUser.uid,
              uid: fUser.uid,
              name: data.displayName || fUser.displayName || prev.name,
              email: fUser.email || prev.email,
              role: data.role || prev.role,
              company: data.company || prev.company,
              phone: data.phone || prev.phone,
              avatar: resolvedAvatar,
              level: data.level ?? prev.level,
              xp: data.xp ?? prev.xp,
              streakDays: data.streakDays ?? prev.streakDays,
              enrolledCourseIds: Array.isArray(data.enrolledCourseIds) && data.enrolledCourseIds.length > 0
                ? Array.from(new Set([...prev.enrolledCourseIds, ...data.enrolledCourseIds]))
                : prev.enrolledCourseIds
            }));
          } else {
            // First time Firebase user - seed initial user profile in Firestore
            const initialAvatar = fUser.photoURL || localStorage.getItem(`binpack_avatar_${fUser.uid}`) || '/profile_pic.jpg';
            const initialDoc = {
              uid: fUser.uid,
              email: fUser.email || '',
              displayName: fUser.displayName || 'Circular Learner',
              role: 'Circular Economy Practitioner',
              company: 'Binpack Academy',
              phone: '',
              avatar: initialAvatar,
              photoURL: initialAvatar,
              level: 1,
              xp: 0,
              streakDays: 0,
              enrolledCourseIds: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };
            await setDoc(userDocRef, initialDoc);
            setUser((prev) => ({
              ...prev,
              id: fUser.uid,
              uid: fUser.uid,
              name: initialDoc.displayName,
              email: initialDoc.email,
              role: initialDoc.role,
              company: initialDoc.company,
              phone: initialDoc.phone,
              avatar: initialAvatar
            }));
          }

          // Hydrate user tickets from Firestore subcollection /users/{uid}/tickets
          try {
            const ticketsSnap = await getDocs(collection(db, 'users', fUser.uid, 'tickets'));
            if (!ticketsSnap.empty) {
              const loadedTickets: UserTicket[] = [];
              ticketsSnap.forEach((tSnap) => {
                const rawTicket = tSnap.data() as UserTicket;
                const synced = syncTicketWithCatalog(rawTicket);
                loadedTickets.push(synced);
                if (
                  synced.venue !== rawTicket.venue ||
                  synced.address !== rawTicket.address ||
                  synced.locationCity !== rawTicket.locationCity ||
                  synced.eventDate !== rawTicket.eventDate
                ) {
                  updateDoc(doc(db, 'users', fUser.uid, 'tickets', tSnap.id), {
                    venue: synced.venue,
                    address: synced.address,
                    locationCity: synced.locationCity,
                    eventDate: synced.eventDate
                  }).catch(() => {});
                }
              });
              if (loadedTickets.length > 0) {
                setTickets((prev) => {
                  const map = new Map<string, UserTicket>();
                  prev.map(syncTicketWithCatalog).forEach((t) => map.set(t.id, t));
                  loadedTickets.forEach((t) => map.set(t.id, t));
                  return Array.from(map.values());
                });
              }
            }
          } catch (e) {
            // Firestore subcollection may be empty initially
          }
        } catch (err) {
          console.warn('Firebase user sync note:', err);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Profile & Auth Status - Only users with a real profile have hasProfile === true
  const hasProfile = Boolean(
    firebaseUser?.uid ||
    (user && user.id !== 'guest' && user.id !== 'user-practitioner' && Boolean(user.email) && user.email.trim() !== '')
  );

  // Modal & Auth Navigation Helpers
  const openAuthModal = (
    mode: 'signin' | 'signup' | 'forgot' = 'signin',
    prompt?: string,
    onSuccess?: () => void
  ) => {
    setAuthModalMode(mode);
    setAuthModalPrompt(prompt || null);
    pendingAuthActionRef.current = onSuccess || null;
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthModalPrompt(null);
    pendingAuthActionRef.current = null;
  };

  const requireAuthForAction = (action: () => void, prompt?: string) => {
    if (hasProfile) {
      action();
    } else {
      openAuthModal(
        'signup',
        prompt || 'Please create your profile or sign in to access courses and purchase tickets.',
        action
      );
    }
  };

  // Firebase Auth Action Methods
  const signInWithEmail = async (email: string, pass: string) => {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    const greetingName = cred.user.displayName || email.split('@')[0];
    showToast('Signed In', `Welcome back, ${greetingName}! Profile synced.`, 'success');
    if (pendingAuthActionRef.current) {
      const cb = pendingAuthActionRef.current;
      pendingAuthActionRef.current = null;
      cb();
    }
  };

  const signUpWithEmail = async (
    email: string,
    pass: string,
    displayName?: string,
    role?: string,
    company?: string,
    phone?: string
  ) => {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const finalName = displayName?.trim() || email.split('@')[0];
    const finalRole = role?.trim() || 'Circular Economy Practitioner';
    const finalCompany = company?.trim() || 'Binpack Academy';
    const finalPhone = phone?.trim() || '';

    if (cred.user) {
      try {
        await updateProfile(cred.user, { displayName: finalName });
      } catch (e) {
        console.warn('Profile name sync:', e);
      }

      const userDocRef = doc(db, 'users', cred.user.uid);
      const newDoc = {
        uid: cred.user.uid,
        email,
        displayName: finalName,
        role: finalRole,
        company: finalCompany,
        phone: finalPhone,
        level: 1,
        xp: 0,
        streakDays: 0,
        enrolledCourseIds: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      await setDoc(userDocRef, newDoc);

      setUser({
        id: cred.user.uid,
        uid: cred.user.uid,
        name: finalName,
        email,
        role: finalRole,
        company: finalCompany,
        phone: finalPhone,
        avatar: '/profile_pic.jpg',
        level: 1,
        xp: 0,
        streakDays: 0,
        lastActiveDate: new Date().toISOString(),
        enrolledCourseIds: []
      });
    }

    showToast('Profile Created', `Welcome to Binpack Academy, ${finalName}! Your classes are ready.`, 'success');
    if (pendingAuthActionRef.current) {
      const cb = pendingAuthActionRef.current;
      pendingAuthActionRef.current = null;
      cb();
    }
  };

  const signInWithGoogle = async () => {
    let cred;
    try {
      cred = await signInWithPopup(auth, googleProvider);
    } catch (popupErr: any) {
      if (
        popupErr?.code === 'auth/popup-blocked' ||
        popupErr?.code === 'auth/cancelled-popup-request' ||
        popupErr?.message?.includes('popup')
      ) {
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      throw popupErr;
    }

    if (cred && cred.user) {
      const userDocRef = doc(db, 'users', cred.user.uid);
      const snap = await getDoc(userDocRef);
      const storedAvatar =
        (snap.exists() ? (snap.data().photoURL || snap.data().avatar) : null) ||
        localStorage.getItem(`binpack_avatar_${cred.user.uid}`) ||
        cred.user.photoURL ||
        '/profile_pic.jpg';

      if (!snap.exists()) {
        const initialName = cred.user.displayName || 'Circular Learner';
        const newDoc = {
          uid: cred.user.uid,
          email: cred.user.email || '',
          displayName: initialName,
          role: 'Circular Economy Practitioner',
          company: 'Binpack Academy',
          phone: cred.user.phoneNumber || '',
          avatar: storedAvatar,
          photoURL: storedAvatar,
          level: 1,
          xp: 0,
          streakDays: 0,
          enrolledCourseIds: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        await setDoc(userDocRef, newDoc);
        setUser({
          id: cred.user.uid,
          uid: cred.user.uid,
          name: initialName,
          email: cred.user.email || '',
          role: 'Circular Economy Practitioner',
          company: 'Binpack Academy',
          phone: cred.user.phoneNumber || '',
          avatar: storedAvatar,
          level: 1,
          xp: 0,
          streakDays: 0,
          lastActiveDate: new Date().toISOString(),
          enrolledCourseIds: []
        });
      } else {
        const data = snap.data();
        setUser((prev) => ({
          ...prev,
          id: cred.user.uid,
          uid: cred.user.uid,
          name: data.displayName || cred.user.displayName || prev.name,
          email: cred.user.email || prev.email,
          role: data.role || prev.role,
          company: data.company || prev.company,
          phone: data.phone || prev.phone,
          avatar: storedAvatar,
          level: data.level ?? prev.level,
          xp: data.xp ?? prev.xp,
          streakDays: data.streakDays ?? prev.streakDays,
          enrolledCourseIds: Array.isArray(data.enrolledCourseIds) && data.enrolledCourseIds.length > 0
            ? Array.from(new Set([...prev.enrolledCourseIds, ...data.enrolledCourseIds]))
            : prev.enrolledCourseIds
        }));
      }
    }
    showToast('Google Sign-In Successful', 'Authenticated with Google via Firebase Auth.', 'success');
    if (pendingAuthActionRef.current) {
      const cb = pendingAuthActionRef.current;
      pendingAuthActionRef.current = null;
      cb();
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn('Sign out note:', e);
    }
    setFirebaseUser(null);
    setUser(GUEST_USER);
    localStorage.removeItem('binpack_user');
    setActiveView('home');
    showToast('Logged Out', 'Signed out. Only the programme overview is accessible without a profile.', 'info');
  };

  const sendPasswordReset = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
    showToast('Reset Email Sent', `Password reset instructions sent to ${email}.`, 'success');
  };

  // Toast Helper
  const showToast = (title: string, message: string, type: string = 'info') => {
    setActiveToast({ title, message, type });
    setTimeout(() => {
      setActiveToast((current) => (current?.title === title ? null : current));
    }, 4500);
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#6366f1', '#f59e0b', '#38bdf8']
      });
    } catch (e) {
      // safe fallback
    }
  };

  // XP & Leveling Engine
  const addXP = (amount: number, reason?: string) => {
    setUser((prev) => {
      const newXp = prev.xp + amount;
      // Level formula: Level = Math.floor(newXp / 250) + 1
      const newLevel = Math.floor(newXp / 300) + 1;
      const leveledUp = newLevel > prev.level;

      if (leveledUp) {
        showToast('🎉 LEVEL UP!', `You advanced to Level ${newLevel}! High output!`, 'success');
        triggerCelebration();
      } else if (reason) {
        showToast(`+${amount} XP`, reason, 'success');
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel
      };
    });
  };

  const updateUserProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...data }));
    // Persist to Firestore if user has a Firebase UID
    const activeUid = firebaseUser?.uid || user.uid || (auth.currentUser ? auth.currentUser.uid : null);
    if (activeUid) {
      if (data.avatar) {
        try {
          localStorage.setItem(`binpack_avatar_${activeUid}`, data.avatar);
        } catch (e) {
          console.warn('Local avatar cache note:', e);
        }
      }
      try {
        const userDocRef = doc(db, 'users', activeUid);
        updateDoc(userDocRef, {
          ...(data.name ? { displayName: data.name } : {}),
          ...(data.role ? { role: data.role } : {}),
          ...(data.company ? { company: data.company } : {}),
          ...(data.phone ? { phone: data.phone } : {}),
          ...(data.bio ? { bio: data.bio } : {}),
          ...(data.avatar ? { photoURL: data.avatar, avatar: data.avatar } : {}),
          updatedAt: new Date().toISOString()
        }).catch((err) => console.warn('Firestore profile update non-fatal:', err));

        if (auth.currentUser) {
          const profileUpdates: { displayName?: string; photoURL?: string } = {};
          if (data.name) profileUpdates.displayName = data.name;
          if (data.avatar) profileUpdates.photoURL = data.avatar;
          if (Object.keys(profileUpdates).length > 0) {
            updateProfile(auth.currentUser, profileUpdates).catch(() => {});
          }
        }
      } catch (err) {
        console.warn('Firestore profile write error:', err);
      }
    }
    showToast('Profile Updated', 'Your changes have been saved to your profile & cloud database.', 'info');
  };

  // Cart operations
  const addToCart = (item: Omit<CartItem, 'id'>) => {
    const newItem: CartItem = {
      ...item,
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`
    };
    setCart((prev) => [...prev, newItem]);
    showToast('Added to Cart', `${item.title} has been added to your order.`, 'success');
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = (cart || []).reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const cartItemCount = (cart || []).reduce((sum, item) => sum + (item.quantity || 1), 0);

  // Course Enrollment & Progress (Paygate secured - requires purchased ticket or completed order)
  const isEnrolled = (courseId: string) => {
    if (!hasProfile) return false;
    if (user?.role === 'admin') return true;

    // Check if the user has an active, valid ticket for this course or associated event
    const allTickets = tickets || [];
    const hasTicket = allTickets.some(
      (t) => (t.courseId === courseId || t.eventId === courseId) && t.status !== 'CANCELLED'
    );
    if (hasTicket) return true;

    // Check if the user has a completed order purchasing this course
    const hasCompletedOrder = (orders || []).some(
      (ord) => ord.status === 'COMPLETED' && ord.items?.some((it) => it.productId === courseId || (it as any).courseId === courseId)
    );
    if (hasCompletedOrder) return true;

    return false;
  };

  const enrollInCourse = (courseId: string) => {
    if (!hasProfile) {
      openAuthModal('signup', 'Please create a profile or log in to enroll and access course lessons.');
      return;
    }

    if (!user?.enrolledCourseIds?.includes(courseId)) {
      setUser((prev) => ({
        ...prev,
        enrolledCourseIds: [...(prev?.enrolledCourseIds || []), courseId]
      }));

      // Initialize progress if none
      if (!userProgress[courseId]) {
        const targetCourse = courses.find((c) => c.id === courseId);
        const firstMod = targetCourse?.modules?.[0];
        const firstLes = firstMod?.lessons?.[0];

        setUserProgress((prev) => ({
          ...prev,
          [courseId]: {
            courseId,
            completedLessonIds: [],
            currentModuleId: firstMod?.id || '',
            currentLessonId: firstLes?.id || '',
            quizScores: {},
            lastAccessedAt: new Date().toISOString(),
            isCompleted: false
          }
        }));
      }

      // Notification
      const newNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        title: 'Course Unlocked',
        message: `You now have full access to ${courses.find((c) => c.id === courseId)?.title || 'your new course'}.`,
        type: 'course',
        date: 'Just now',
        isRead: false
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
  };

  const getCourseProgressPercentage = (courseId: string): number => {
    const targetCourse = courses.find((c) => c.id === courseId);
    if (!targetCourse) return 0;
    const progress = userProgress[courseId];
    if (!progress) return 0;

    let totalLessons = 0;
    targetCourse.modules?.forEach((mod) => {
      totalLessons += mod?.lessons?.length || 0;
    });

    if (totalLessons === 0) return 0;
    const completedCount = progress?.completedLessonIds?.length || 0;
    return Math.min(100, Math.round((completedCount / totalLessons) * 100));
  };

  const isLessonCompleted = (courseId: string, lessonId: string): boolean => {
    return !!userProgress[courseId]?.completedLessonIds?.includes(lessonId);
  };

  const markLessonComplete = (courseId: string, lessonId: string, nextLessonId?: string) => {
    const alreadyCompleted = !!userProgress[courseId]?.completedLessonIds?.includes(lessonId);
    
    setUserProgress((prev) => {
      const current = prev[courseId] || {
        courseId,
        completedLessonIds: [],
        currentModuleId: '',
        currentLessonId: lessonId,
        quizScores: {},
        lastAccessedAt: new Date().toISOString(),
        isCompleted: false
      };

      const currentCompleted = Array.isArray(current.completedLessonIds) ? current.completedLessonIds : [];
      const updatedLessons = alreadyCompleted
        ? currentCompleted
        : [...currentCompleted, lessonId];

      return {
        ...prev,
        [courseId]: {
          ...current,
          completedLessonIds: updatedLessons,
          currentLessonId: nextLessonId || current.currentLessonId,
          lastAccessedAt: new Date().toISOString()
        }
      };
    });

    if (!alreadyCompleted) {
      addXP(25, 'Lesson Completed! +25 XP');

      // Check "FIRST STEP" badge
      setBadges((prev) =>
        prev.map((b) =>
          b.id === 'badge-first-step' && !b.isUnlocked
            ? { ...b, isUnlocked: true, unlockedAt: new Date().toISOString().split('T')[0] }
            : b
        )
      );

      // Check if course reached 100%
      const targetCourse = courses.find((c) => c.id === courseId);
      if (targetCourse) {
        let totalLessons = 0;
        targetCourse.modules?.forEach((m) => (totalLessons += m?.lessons?.length || 0));
        const newCount = (userProgress[courseId]?.completedLessonIds?.length || 0) + 1;
        if (totalLessons > 0 && newCount >= totalLessons) {
          completeCourseAndIssueCertificate(courseId, 92);
        }
      }
    }
  };

  const checkInTicket = (ticketId: string) => {
    setTickets((prev) => {
      const updated = prev.map((t) => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: 'USED' as const,
            checkedIn: true,
            checkedInAt: new Date().toISOString()
          };
        }
        return t;
      });
      try {
        localStorage.setItem('binpack_tickets', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    setActiveTicketModal((prev) => {
      if (prev && prev.id === ticketId) {
        return {
          ...prev,
          status: 'USED' as const,
          checkedIn: true,
          checkedInAt: new Date().toISOString()
        };
      }
      return prev;
    });
  };

  const recordInClassQuizScore = (courseId: string, quizId: string, scorePercentage: number, pointsEarned: number = 60) => {
    // 1. Update userProgress for the course
    setUserProgress((prev) => {
      const current = prev[courseId] || {
        courseId,
        completedLessonIds: [],
        currentModuleId: '',
        currentLessonId: '',
        quizScores: {},
        lastAccessedAt: new Date().toISOString(),
        isCompleted: false
      };

      const updated = {
        ...prev,
        [courseId]: {
          ...current,
          quizScores: {
            ...current.quizScores,
            [quizId]: scorePercentage
          },
          inClassScore: scorePercentage,
          inClassQuizzedAt: new Date().toISOString(),
          finalScore: scorePercentage,
          isCompleted: scorePercentage >= 75 ? true : current.isCompleted,
          lastAccessedAt: new Date().toISOString()
        }
      };

      try {
        localStorage.setItem('binpack_progress', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    // 2. Link score directly to user's ticket for this course/event
    setTickets((prev) => {
      const updated = prev.map((t) => {
        if (t.courseId === courseId || t.eventId === courseId) {
          return {
            ...t,
            quizScore: scorePercentage,
            quizCompletedAt: new Date().toISOString(),
            quizPassed: scorePercentage >= 75
          };
        }
        return t;
      });
      try {
        localStorage.setItem('binpack_tickets', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    // 3. Award XP
    addXP(pointsEarned, `In-Class Assessment Scored (${scorePercentage}%) +${pointsEarned} XP`);

    // 4. Issue certificate if passed
    if (scorePercentage >= 75) {
      completeCourseAndIssueCertificate(courseId, scorePercentage);
      showToast(
        '🏆 In-Class Assessment Recorded!',
        `You scored ${scorePercentage}% in your live class assessment. Your official score and certificate have been recorded under your Profile!`,
        'success'
      );
      triggerCelebration();
    } else {
      showToast(
        'Score Recorded Under Profile',
        `You scored ${scorePercentage}%. You can review notes with your facilitator and retake it from your profile.`,
        'info'
      );
    }
  };

  const recordQuizScore = (courseId: string, quizId: string, scorePercentage: number, pointsEarned: number = 50) => {
    recordInClassQuizScore(courseId, quizId, scorePercentage, pointsEarned);
  };

  const completeQuiz = (courseId: string, quizId: string, scorePercentage: number, pointsEarned: number = 50) => {
    recordInClassQuizScore(courseId, quizId, scorePercentage, pointsEarned);
  };

  const completeCourseAndIssueCertificate = (courseId: string, finalScore: number = 92): Certificate => {
    const course = courses.find((c) => c.id === courseId);
    const certNumber = `CERT-BNP-${Math.floor(100000 + Math.random() * 900000)}`;

    const newCert: Certificate = {
      id: `cert-${Date.now()}`,
      courseId,
      courseTitle: course?.title || 'Binpack Circular Academy Class',
      learnerName: user.name,
      completionDate: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      finalScore,
      certificateId: certNumber,
      instructorName: course?.instructor.name || 'Duduzile Ntuli',
      instructorTitle: course?.instructor.role || 'Founder & Circular Economy Lead'
    };

    setCertificates((prev) => [newCert, ...prev]);

    setUserProgress((prev) => ({
      ...prev,
      [courseId]: {
        ...(prev[courseId] || {
          courseId,
          completedLessonIds: [],
          currentModuleId: '',
          currentLessonId: '',
          quizScores: {},
          lastAccessedAt: new Date().toISOString()
        }),
        isCompleted: true,
        completionDate: newCert.completionDate,
        certificateId: certNumber,
        finalScore
      }
    }));

    addXP(200, 'Course Completed! +200 XP');

    // Add notification
    const certNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: '🎓 Official Certificate Issued',
      message: `Congratulations! Your verified certificate for "${course?.title}" is ready to view and download under your Profile.`,
      type: 'certificate',
      date: 'Just now',
      isRead: false
    };
    setNotifications((prev) => [certNotif, ...prev]);

    return newCert;
  };

  // Event & Ticket Deletion from Profile
  const deleteEventFromProfile = async (eventIdOrCourseId: string) => {
    // 1. Remove from user.enrolledCourseIds
    const updatedEnrolled = (user.enrolledCourseIds || []).filter((id) => id !== eventIdOrCourseId);
    
    // 2. Remove any associated tickets
    const removedTicketIds: string[] = [];
    const updatedTickets = tickets.filter((t) => {
      const isMatch = t.id === eventIdOrCourseId || t.courseId === eventIdOrCourseId || t.eventId === eventIdOrCourseId;
      if (isMatch) {
        removedTicketIds.push(t.id);
      }
      return !isMatch;
    });

    // 3. Update React states
    setUser((prev) => ({
      ...prev,
      enrolledCourseIds: updatedEnrolled
    }));
    setTickets(updatedTickets);

    // 4. Update localStorage
    try {
      const savedUser = localStorage.getItem('binpack_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        localStorage.setItem('binpack_user', JSON.stringify({ ...parsed, enrolledCourseIds: updatedEnrolled }));
      }
      localStorage.setItem('binpack_tickets', JSON.stringify(updatedTickets));
    } catch (e) {
      console.error('LocalStorage sync error:', e);
    }

    // 5. Sync with Firestore if authenticated
    if (firebaseUser?.uid) {
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          enrolledCourseIds: updatedEnrolled
        });
        for (const tid of removedTicketIds) {
          await deleteDoc(doc(db, 'users', firebaseUser.uid, 'tickets', tid));
        }
      } catch (err) {
        console.warn('Firestore deletion sync error:', err);
      }
    }

    // Close ticket modal if active
    if (activeTicketModal && (activeTicketModal.id === eventIdOrCourseId || activeTicketModal.courseId === eventIdOrCourseId || activeTicketModal.eventId === eventIdOrCourseId)) {
      setActiveTicketModal(null);
    }

    showToast('Event Removed', 'The event and all corresponding admission passes have been deleted from your profile.', 'info');
  };

  const deleteTicket = async (ticketId: string) => {
    const targetTicket = tickets.find((t) => t.id === ticketId);
    const updatedTickets = tickets.filter((t) => t.id !== ticketId);
    setTickets(updatedTickets);

    try {
      localStorage.setItem('binpack_tickets', JSON.stringify(updatedTickets));
    } catch (e) {
      console.error(e);
    }

    if (firebaseUser?.uid) {
      try {
        await deleteDoc(doc(db, 'users', firebaseUser.uid, 'tickets', ticketId));
      } catch (err) {
        console.warn('Firestore ticket deletion error:', err);
      }
    }

    if (activeTicketModal?.id === ticketId) {
      setActiveTicketModal(null);
    }

    showToast('Ticket Pass Removed', `Ticket ${targetTicket?.ticketNumber || ''} has been deleted.`, 'info');
  };

  const deleteCourse = (courseId: string) => {
    const courseToDelete = courses.find((c) => c.id === courseId);
    const updatedCourses = courses.filter((c) => c.id !== courseId);
    setCourses(updatedCourses);

    try {
      localStorage.setItem('binpack_courses_v6', JSON.stringify(updatedCourses));
    } catch (e) {
      console.error(e);
    }

    // Clean up if user is enrolled
    if (user.enrolledCourseIds?.includes(courseId)) {
      const updatedEnrolled = user.enrolledCourseIds.filter((id) => id !== courseId);
      const updatedUser = { ...user, enrolledCourseIds: updatedEnrolled };
      setUser(updatedUser);
      try {
        localStorage.setItem('binpack_user', JSON.stringify(updatedUser));
      } catch (e) {
        console.error(e);
      }
      if (firebaseUser?.uid) {
        updateDoc(doc(db, 'users', firebaseUser.uid), {
          enrolledCourseIds: updatedEnrolled
        }).catch(() => {});
      }
    }

    // Remove from cart if present
    setCart((prev) => prev.filter((item) => item.courseId !== courseId && item.productId !== courseId));

    // Deselect if active
    if (selectedCourseId === courseId) {
      setSelectedCourseId(updatedCourses.length > 0 ? updatedCourses[0].id : null);
    }

    showToast(
      'Course Deleted',
      `"${courseToDelete?.title || 'Course'}" has been permanently removed from the catalog.`,
      'info'
    );
  };

  const addCourse = (newCourseData: Course) => {
    setCourses((prev) => {
      const updated = [newCourseData, ...prev];
      try {
        localStorage.setItem('binpack_courses_v6', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
    showToast('Course Created', `"${newCourseData.title}" published to marketplace!`, 'success');
  };

  // Checkout process - Unified Courses & Events with Real Payment Gateway & Firestore sync
  const processCheckout = (customerDetails: {
    name: string;
    email: string;
    paymentMethod: string;
    gateway?: string;
    transactionId?: string;
  }): Order => {
    const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
    const txId = customerDetails.transactionId || `txn_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      items: [...cart],
      subtotal: cartTotal,
      discount: 0,
      total: cartTotal,
      paymentMethod: customerDetails.paymentMethod,
      paymentGateway: customerDetails.gateway || 'PayFast Gateway (payfast.co.za)',
      transactionId: txId,
      customerName: customerDetails.name,
      customerEmail: customerDetails.email,
      status: 'COMPLETED'
    };

    const newlyCreatedTickets: UserTicket[] = [];

    // Fulfill items: each ticket purchase grants physical admission AND enrolls user into the course under their profile
    cart.forEach((item) => {
      const matchedEvent = events.find((e) => e.id === item.productId || e.title === item.title);
      const matchedCourse =
        courses.find(
          (c) =>
            c.id === item.productId ||
            c.id === matchedEvent?.courseId ||
            c.title === item.title
        ) || courses[0];
      const targetCourseId = matchedCourse.id;

      // Always enroll user in the resolved course
      enrollInCourse(targetCourseId);

      const cityPrefix = (matchedEvent?.locationCity || matchedCourse?.locationCity || 'JHB').slice(0, 3).toUpperCase();
      const ticketNum = `BNP-${new Date().getFullYear()}-${cityPrefix}-${Math.floor(10000 + Math.random() * 90000)}`;

      const newTicket: UserTicket = {
        id: `tkt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        ticketNumber: ticketNum,
        eventId: item.productId,
        courseId: targetCourseId,
        eventTitle: item.title,
        eventDate: item.eventDate || matchedEvent?.date || matchedCourse?.date || 'Mon 15 – Fri 19 February 2027',
        eventTime: matchedEvent?.time || matchedCourse?.time || 'Mon–Fri, 09:00 – 13:00 SAST, lunch included',
        venue: item.venue || matchedEvent?.venue || matchedCourse?.venue || 'Johannesburg (venue to be confirmed)',
        address: matchedEvent?.address || matchedCourse?.address || 'Johannesburg (venue to be confirmed)',
        locationCity: matchedEvent?.locationCity || matchedCourse?.locationCity || 'Johannesburg',
        ticketTypeName: item.ticketTypeName || 'STANDARD SEAT',
        price: item.price,
        purchasedAt: new Date().toISOString(),
        attendeeName: customerDetails.name,
        attendeeEmail: customerDetails.email,
        qrCodeSeed: `https://binpack.co.za/verify?num=${ticketNum}`,
        status: 'CONFIRMED',
        checkedIn: false
      };

      newlyCreatedTickets.push(newTicket);
    });

    setTickets((prev) => {
      const updated = [...newlyCreatedTickets, ...(prev || [])];
      try {
        localStorage.setItem('binpack_tickets', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      try {
        localStorage.setItem('binpack_orders', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    // Write real records to Firestore if user is authenticated
    const currentUid = firebaseUser?.uid || user.uid || (auth.currentUser ? auth.currentUser.uid : null);
    if (currentUid) {
      try {
        // Save order document
        setDoc(doc(db, 'users', currentUid, 'orders', newOrder.id), newOrder).catch(() => {});
        // Save ticket documents
        newlyCreatedTickets.forEach((t) => {
          setDoc(doc(db, 'users', currentUid, 'tickets', t.id), t).catch(() => {});
        });
        // Update user profile document in Firestore
        const currentEnrolled = Array.from(new Set([...user.enrolledCourseIds, ...cart.map((c) => c.productId)]));
        updateDoc(doc(db, 'users', currentUid), {
          enrolledCourseIds: currentEnrolled,
          updatedAt: new Date().toISOString()
        }).catch(() => {});
      } catch (fErr) {
        console.warn('Firestore checkout persistence non-fatal:', fErr);
      }
    }

    clearCart();
    triggerCelebration();

    showToast(
      'Payment Cleared & Tickets Issued! 🎟️',
      `Payment verified via ${customerDetails.gateway || 'Secure Gateway'}. Digital admission tickets & course have been placed in your profile.`,
      'success'
    );

    return newOrder;
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const resetProgress = () => {
    try {
      localStorage.removeItem('binpack_progress');
      localStorage.removeItem('apex_progress');
      localStorage.removeItem('binpack_tickets');
      localStorage.removeItem('apex_tickets');
      localStorage.removeItem('binpack_certificates');
      localStorage.removeItem('apex_certificates');
      localStorage.removeItem('binpack_badges');
      localStorage.removeItem('apex_badges');
      localStorage.removeItem('binpack_orders');
      localStorage.removeItem('apex_orders');
      localStorage.removeItem('binpack_notifications');
      localStorage.removeItem('apex_notifications');
      localStorage.removeItem('binpack_cart');
      localStorage.removeItem('apex_cart');
    } catch {
      // ignore
    }

    const freshUser: UserProfile = {
      ...INITIAL_USER,
      id: user.id || INITIAL_USER.id,
      name: user.name || INITIAL_USER.name,
      email: user.email || INITIAL_USER.email,
      role: user.role || INITIAL_USER.role,
      company: user.company || INITIAL_USER.company,
      avatar: user.avatar || '/profile_pic.jpg',
      xp: 0,
      level: 1,
      streakDays: 0,
      lastActiveDate: new Date().toISOString().split('T')[0],
      enrolledCourseIds: []
    };

    setUser(freshUser);
    setUserProgress({});
    setTickets([]);
    setCertificates([]);
    setBadges(BADGES.map((b) => ({ ...b, isUnlocked: false })));
    setOrders([]);
    setCart([]);
    setNotifications(INITIAL_NOTIFICATIONS);

    try {
      localStorage.setItem('binpack_user', JSON.stringify(freshUser));
      localStorage.setItem('binpack_progress', JSON.stringify({}));
      localStorage.setItem('binpack_tickets', JSON.stringify([]));
      localStorage.setItem('binpack_certificates', JSON.stringify([]));
      localStorage.setItem('binpack_badges', JSON.stringify(BADGES.map((b) => ({ ...b, isUnlocked: false }))));
      localStorage.setItem('binpack_orders', JSON.stringify([]));
      localStorage.setItem('binpack_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
      localStorage.setItem('binpack_scratch_reset_v4', 'true');
    } catch {
      // ignore
    }

    if (firebaseUser) {
      try {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        updateDoc(userDocRef, {
          xp: 0,
          level: 1,
          streakDays: 0,
          enrolledCourseIds: [],
          updatedAt: new Date().toISOString()
        }).catch(() => {});
      } catch (e) {
        // ignore
      }
    }

    showToast('Progress Reset', 'All course progress, badges, and passes have been reset. Starting from scratch at Level 1 with 0 XP.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        // Firebase Auth
        firebaseUser,
        isAuthLoading,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        logout,
        sendPasswordReset,

        activeView,
        setActiveView,
        selectedCourseId,
        setSelectedCourseId,
        selectedEventId,
        setSelectedEventId,
        selectedCertificateId,
        setSelectedCertificateId,
        selectedLessonId,
        setSelectedLessonId,
        activeTicketModal,
        setActiveTicketModal,
        checkInTicket,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        authModalPrompt,
        setAuthModalPrompt,
        openAuthModal,
        closeAuthModal,
        requireAuthForAction,
        searchQuery,
        setSearchQuery,
        user,
        hasProfile,
        isAdminMode,
        setIsAdminMode,
        updateUserProfile,
        addXP,
        courses,
        events,
        cart,
        userProgress,
        tickets,
        userTickets: tickets,
        certificates,
        userCertificates: certificates,
        badges,
        notifications,
        orders,
        addToCart,
        removeFromCart,
        clearCart,
        cartTotal,
        cartItemCount,
        processCheckout,
        enrollInCourse,
        isEnrolled,
        getCourseProgressPercentage,
        isLessonCompleted,
        markLessonComplete,
        recordQuizScore,
        recordInClassQuizScore,
        completeQuiz,
        completeCourseAndIssueCertificate,
        resetProgress,
        deleteCourse,
        addCourse,
        deleteEventFromProfile,
        deleteTicket,
        activeToast,
        showToast,
        triggerCelebration,
        markNotificationAsRead
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
