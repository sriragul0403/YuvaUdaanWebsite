export type ContestType = 'primary' | 'addon';

export type RegistrationStatus = 'Confirmed' | 'Checked-In' | 'Waitlist' | 'Disqualified';

export type CertificateType = 'Participation' | 'Merit' | 'Winner';

export interface JudgingCriterion {
  label: string;
  marks: number;
}

export interface ProblemStatement {
  id: string;
  title: string;
  domain: string;
  description: string;
  maxTeams?: number; // e.g., 4 for TH-01..TH-10
  note?: string;
  whoAffected?: string;
  where?: string;
  surveyData?: string;
  sdg?: string;
}

export interface Contest {
  number: number;
  id: string; // e.g., 'contest-1'
  code: string; // e.g., 'CC', 'TH', 'AI', 'SF'
  title: string;
  shortTitle: string;
  tagline: string;
  type: ContestType;
  icon: string;
  accentColor: string;
  minTeamSize: number;
  maxTeamSize: number;
  crossBranchRequired: boolean;
  venue: string;
  timing: string;
  submissionDeadline: string;
  submissionRequired: string;
  facultyCoordinator: string;
  facultyPhone?: string;
  studentCoordinators: string;
  studentCoordinatorList?: { name: string; phone?: string }[];
  budgetLimit?: string;
  aim: string;
  whatYouDo: string[];
  rules: string[];
  bringList: string[];
  judgingCriteria: JudgingCriterion[];
  slotCap?: number; // e.g., 60 for Sustainable Fashion Show
  problemPrefix?: string; // 'FM' | 'NZ' | 'DS' | 'DQ' | 'AI' | 'TH'
  problemStatements?: ProblemStatement[];
  themes?: string[];
  categories?: string[];
  specialAwards?: string[];
  subEvents?: string[];
  highlights: string[];
}

export interface TeamMember {
  fullName: string;
  registerNumber: string;
  college?: string;
  department: string;
  year: string;
}

export interface TeamLeader extends TeamMember {
  email: string;
  phone: string;
}

export interface ContestSpecificData {
  // Contest 1: Community Connect
  communityName?: string;
  communityType?: string;
  contactPersonName?: string;
  contactPersonPhone?: string;
  // Contest 2: Yuva Bazaar (add-on)
  stallName?: string;
  productCategory?: string;
  productCategoryOther?: string;
  priceRange?: string;
  lyricsCornerSlot?: boolean;
  // Contest 4: Net-Zero Campus
  preferredCampusPlace?: string;
  // Contest 5: DS-6 idea note
  ds6IdeaNote?: string;
  // Contest 7: Waste-to-Wonder (add-on)
  wasteCategory?: string;
  wasteMaterialNote?: string;
  // Contest 9: Sustainable Fashion
  fashionTheme?: string;
  // Contest 10: Yuva Sansad & Kala Utsav (add-on)
  subEvent?: string;
}

export interface Registration {
  id?: string; // Firestore document ID
  teamId: string; // e.g., YU27-TH-004
  createdAt: string; // ISO string
  primaryContest: number; // 1, 3, 4, 5, 6, 8, 9, or 11
  contestCode: string; // e.g., 'TH', 'AI', 'SF'
  addOnContests: number[]; // subset of [2, 7, 10] (max 1)
  problemStatementId?: string; // e.g., 'TH-01', 'AI-3'
  contestSpecificData: ContestSpecificData;
  teamName: string;
  leader: TeamLeader;
  members: TeamMember[]; // Additional members (leader is stored separately)
  status: RegistrationStatus;
  certificateType?: CertificateType;
  certificateAwardLabel?: string; // e.g., "1st Place", "Best Innovation"
  branches?: string[]; // Derived unique branches including leader
}

export interface AppSettings {
  registrationOpen: boolean;
  certificatesOpen?: boolean;
  announcementBanner: string;
  registrationCloseDate: string; // ISO string
  updatedAt?: string;
}

export interface KeyDateItem {
  date: string;
  description: string;
  who: string;
  highlight?: boolean;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  venue: string;
  category: 'checkin' | 'ceremony' | 'contest' | 'break' | 'finals' | 'awards';
  icon: string;
}

export const COLLEGES = ['SRM TRP Engineering College'] as const;

export const DEPARTMENTS = [
  'CSE',
  'IT',
  'AI&DS',
  'ECE',
  'EEE',
  'MECH',
  'CIVIL',
  'AIML',
  'MBA',
] as const;

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'] as const;

export const COMMUNITY_TYPES = [
  'Village or Hamlet',
  'Government School',
  'Anganwadi Centre',
  'Old-Age Home',
  'Health Centre',
  'Market / Vendors',
  'Farming / Fishing / Weaving Group',
  'Self-Help Group (SHG)',
  'Settlement / Apartment Association',
] as const;

// Official Yuva Bazaar items (strictly NO food items!)
export const PRODUCT_CATEGORIES = [
  'Paintings & Sketches',
  'Photographs & Prints',
  'Crafts & Jewellery',
  'Cards & Bookmarks',
  'Lyrics & Poetry Books',
  '3D Prints',
  'Electronics Kits',
  'Plants',
  'Other',
] as const;

export const WASTE_CATEGORIES = [
  'Useful Product',
  'Art and Sculpture',
  'Working Model',
] as const;

export const CAMPUS_PLACES = [
  'Administration Block',
  'Library',
  'Hostel',
  'Canteen',
  'Lab Block',
  'Water Tank',
  'Sewage Plant',
] as const;

export const PRICE_RANGES = [
  'Under ₹50',
  '₹50 – ₹100',
  '₹100 – ₹250',
  '₹250 – ₹500',
  '₹500 – ₹1,000',
  'Above ₹1,000',
  'Mixed (₹20 – ₹500+)',
] as const;
