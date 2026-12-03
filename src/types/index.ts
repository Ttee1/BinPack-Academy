export type DeliveryFormat = 'reading' | 'online' | 'in-person' | 'hybrid';

export type CourseCategory =
  | 'Circular Economy & Zero Waste'
  | 'Municipal Waste Transformation'
  | 'Policy, Governance & Compliance'
  | 'Enterprise & Corporate ESG'
  | 'Community & Reclaimer Integration'
  | 'Waste Logistics & Operations';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Instructor {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  bio: string;
  rating?: number;
  studentsCount?: number;
  coursesCount: number;
  socials?: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

export type LessonType = 'video' | 'interactive' | 'quiz' | 'reading' | 'exercise' | 'audio';

export type LearningFormat = 'video' | 'reading' | 'audio' | 'exercise' | 'interactive' | 'quiz';

export interface LessonReadingContent {
  overview: string;
  readTimeMinutes?: number;
  sections?: {
    heading: string;
    body: string;
    keyTakeaway?: string;
  }[];
  coreSections?: {
    heading: string;
    body: string;
    keyTakeaway?: string;
  }[];
  downloadableGuideUrl?: string;
  guideTitle?: string;
  guideFileSize?: string;
}

export interface LessonAudioContent {
  audioUrl?: string;
  durationMinutes: number;
  narratorName: string;
  transcript: string;
  chapters: {
    time: string;
    title: string;
  }[];
}

export interface LessonExerciseContent {
  objective: string;
  instructions: string;
  checklist?: {
    id: string;
    task: string;
    completed?: boolean;
  }[];
  interactiveTool?: {
    type: 'calculator' | 'matrix' | 'planner';
    title: string;
    description: string;
    inputs: {
      key: string;
      label: string;
      unit: string;
      defaultValue: number;
      min?: number;
      max?: number;
    }[];
    resultLabel: string;
    resultUnit: string;
    formulaMultiplier?: number;
  };
  deliverablePrompt: string;
  templateFileName?: string;
  templateFileSize?: string;
}

export interface InteractiveCheckpoint {
  id: string;
  type: 'reveal' | 'scenario' | 'slider' | 'matching' | 'timeline';
  title: string;
  prompt: string;
  data?: any;
  explanation?: string;
}

export interface Question {
  id: string;
  question?: string; // for compatibility
  type: 'multiple-choice' | 'true-false' | 'matching' | 'scenario';
  prompt: string;
  options: (string | { id: string; text: string; isCorrect: boolean })[];
  correctAnswerIndex?: number;
  explanation: string;
  points?: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  passingScore: number; // percentage, e.g. 75
  questions: Question[];
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  type: LessonType;
  isCompleted?: boolean;
  videoUrl?: string;
  summaryText?: string;
  content?: string;
  keyTakeaways?: string[];
  supportedFormats?: LearningFormat[];
  readingContent?: LessonReadingContent;
  audioContent?: LessonAudioContent;
  exerciseContent?: LessonExerciseContent;
  interactiveScenario?: {
    scenario: string;
    options: {
      text: string;
      isBestPractice: boolean;
      feedback: string;
    }[];
  };
  interactiveContent?: {
    overview: string;
    keyTakeaways: string[];
    checkpoint?: InteractiveCheckpoint;
    scenario?: {
      scenarioTitle: string;
      situation: string;
      choices: {
        id: string;
        label: string;
        feedback: string;
        isOptimal: boolean;
      }[];
    };
  };
  quiz?: Quiz;
}

export interface CourseModule {
  id: string;
  title: string;
  description?: string;
  durationHours: number;
  phase?: 'UNDERSTAND' | 'EMPATHISE' | 'DESIGN' | 'MOBILISE' | 'REDESIGN' | 'IMPLEMENT' | string;
  focus?: string;
  durationLabel?: string;
  interactiveActivity?: {
    tool: string;
    task: string;
    templateFileName?: string;
    templateFileSize?: string;
  };
  moduleAssessment?: {
    deliverable: string;
    criteria: string;
  };
  lessons: Lesson[];
}

export type Module = CourseModule;

export interface CourseReview {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedLearner: boolean;
}

export interface Course {
  id: string;
  title: string;
  subtitle?: string;
  programmeHeader?: string;
  slug: string;
  category: CourseCategory | 'Circular Economy' | 'Municipal Waste Transformation' | 'Policy, Governance & Compliance' | 'Enterprise & Corporate ESG' | 'Community & Reclaimer Integration' | 'Waste Logistics & Operations';
  format: DeliveryFormat;
  level: CourseLevel;
  durationHours: number;
  shortDescription: string;
  description: string;
  statHighlights?: { value: string; label: string; source: string }[];
  whoItsFor?: string;
  formatPoints?: string[];
  learningOutcomes?: string[];
  programmeStructure?: { moduleNumber: number; title: string; focus: string; duration: string }[];
  price: number; // in ZAR (R)
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  learnersCount?: number;
  coverImage: string;
  badge?: 'BEST SELLER' | 'NEW' | 'POPULAR' | 'LIMITED' | 'ASSOCIATE TIER' | 'PRACTITIONER TIER';
  outcomes: string[];
  prerequisites?: string[];
  instructor: Instructor;
  modules: CourseModule[];
  reviews: CourseReview[];
  hybridInPersonDate?: string;
  hybridVenue?: string;

  whyBinpack?: string[];
  upcomingCohorts?: {
    cohortNumber: number;
    dates: string;
    isoDate: string;
    endIsoDate: string;
    eventId: string;
  }[];
  venue: string;
  address: string;
  locationCity: string;
  date: string;
  isoDate?: string;
  endIsoDate?: string;
  time: string;
  ticketTypes: TicketType[];
  agenda?: EventAgendaItem[];
  faqs?: { question: string; answer: string }[];
  learningObjectives?: string[];
  onlineAccessIncluded?: boolean;
  supportedFormats?: ('video' | 'reading' | 'audio' | 'exercise')[];
}

export interface TicketType {
  id: string;
  name: string; // 'STANDARD', 'VIP', 'PREMIUM'
  price: number;
  description: string;
  availableTickets: number;
  perks: string[];
}

export interface EventAgendaItem {
  time: string;
  title: string;
  description: string;
  speakerName?: string;
}

export interface TrainingEvent {
  id: string;
  title: string;
  slug: string;
  format: 'in-person' | 'hybrid';
  cohortNumber?: number;
  courseId?: string;
  capacity?: number;
  date: string; // e.g. 'Mon 15 – Fri 19 February 2027'
  isoDate: string;
  endIsoDate?: string;
  time: string; // e.g. 'Mon–Fri, 09:00 – 13:00 SAST, lunch included'
  locationCity: string;
  venue: string;
  address: string;
  coverImage: string;
  shortDescription: string;
  description: string;
  instructor: Instructor;
  agenda: EventAgendaItem[];
  outcomes: string[];
  ticketTypes: TicketType[];
  faq: { question: string; answer: string }[];
  onlineAccessIncluded?: boolean;
}

export interface UserTicket {
  id: string;
  ticketNumber: string;
  eventId: string;
  courseId?: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  address: string;
  ticketTypeName: string;
  price: number;
  purchasedAt: string;
  attendeeName: string;
  attendeeEmail: string;
  qrCodeSeed: string;
  status: 'CONFIRMED' | 'USED' | 'CANCELLED';
  locationCity?: string;
  checkedIn?: boolean;
  checkedInAt?: string;
  quizScore?: number;
  quizCompletedAt?: string;
  quizPassed?: boolean;
}

export interface UserCourseProgress {
  courseId: string;
  completedLessonIds: string[];
  currentModuleId: string;
  currentLessonId: string;
  quizScores: Record<string, number>; // quizId -> score %
  lastAccessedAt: string;
  isCompleted: boolean;
  completionDate?: string;
  certificateId?: string;
  finalScore?: number;
  inClassScore?: number;
  inClassQuizzedAt?: string;
  ticketNumber?: string;
  ticketId?: string;
}

export interface BadgeAchievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
  category: 'learning' | 'quiz' | 'streak' | 'completion';
}

export interface Certificate {
  id: string;
  courseId: string;
  courseTitle: string;
  learnerName: string;
  completionDate: string;
  finalScore: number;
  certificateId: string;
  instructorName: string;
  instructorTitle: string;
}

export interface CartItem {
  id: string; // unique item id
  type: 'course' | 'event';
  productId: string;
  title: string;
  format: DeliveryFormat;
  price: number;
  image: string;
  // Physical event/course attendance ticket details:
  ticketTypeId?: string;
  ticketTypeName?: string;
  eventDate?: string;
  eventLocation?: string;
  venue?: string;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentGateway?: string;
  transactionId?: string;
  customerName: string;
  customerEmail: string;
  status: 'COMPLETED' | 'PROCESSING';
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'course' | 'badge' | 'streak' | 'event' | 'certificate';
  date: string;
  isRead: boolean;
  linkAction?: string;
}

export interface UserProfile {
  id: string;
  uid?: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  phone?: string;
  company?: string;
  bio?: string;
  authProvider?: string;
  xp: number;
  level: number;
  streakDays: number;
  lastActiveDate: string;
  enrolledCourseIds: string[];
}
