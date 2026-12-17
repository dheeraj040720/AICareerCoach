export type Severity = "CRITICAL" | "GRAMMAR" | "STYLE";

export type FeedbackItem = {
  id: string;
  severity: Severity;
  icon: "alert" | "wave" | "link";
  title: string;
  body: string;
};

export type JobMatch = {
  id: string;
  role: string;
  company: string;
  location: string;
  salary: string;
  match: number;
  stack: string[];
  posted: string;
};

export const user = {
  name: "Alex Johnson",
  firstName: "Alex",
  plan: "Intermediate",
  careerPath: "Product Design",
  avatar:
    "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=professional%20corporate%20headshot%20of%20a%20confident%20smiling%20young%20man%20in%20a%20navy%20suit%2C%20clean%20studio%20lighting%2C%20soft%20neutral%20grey%20background%2C%20sharp%20focus&image_size=square",
};

export const resumeMeta = {
  fileName: "resume_v3_final.pdf",
  uploadedAgo: "Uploaded 2 hours ago",
  size: "1.2 MB",
  score: 68,
  status: "Needs Attention",
  summary:
    "Your score is above average for junior roles, but key impact metrics are missing from your experience section.",
  weeklyProgress: 80,
};

export const dashboardStats = {
  readiness: 72,
  industryBenchmark: 65,
  goal: 90,
  interviewPractice: 45,
  counters: [
    { label: "Interviews conducted", value: "12" },
    { label: "Resume versions", value: "04" },
    { label: "Time Spent", value: "18h" },
    { label: "skills verified", value: "12" },
  ] as const,
};

export const feedback: FeedbackItem[] = [
  {
    id: "contact",
    severity: "CRITICAL",
    icon: "alert",
    title: "Contact Info Missing",
    body: "Your phone number is missing from the header. Recruiters need a direct way to reach you besides email.",
  },
  {
    id: "tense",
    severity: "GRAMMAR",
    icon: "wave",
    title: "Tense Inconsistency",
    body: "You use past and present tense interchangeably in your current role description at 'TechFlow Inc'.",
  },
  {
    id: "portfolio",
    severity: "CRITICAL",
    icon: "link",
    title: "Broken Portfolio Link",
    body: "The link to your Behance portfolio returned a 404 error. Ensure the URL is public and correct.",
  },
];

export const improveSuggestions = [
  {
    id: "metrics",
    severity: "STYLE" as Severity,
    icon: "wave" as const,
    title: "Add quantified impact",
    body: "Rewrite two bullet points on your latest role to lead with a number, e.g. \"Reduced onboarding time by 30%\".",
  },
  {
    id: "summary",
    severity: "STYLE" as Severity,
    icon: "wave" as const,
    title: "Sharpen the summary",
    body: "Your opening summary is 6 lines long. Trim it to 2 lines that state your role, domain and strongest result.",
  },
  {
    id: "keywords",
    severity: "STYLE" as Severity,
    icon: "link" as const,
    title: "Mirror the job keywords",
    body: "Add 'design systems' and 'user research' to your skills block to match 70% of the roles you are targeting.",
  },
];

export const strengths = [
  {
    id: "layout",
    severity: "STYLE" as Severity,
    icon: "wave" as const,
    title: "Strong action verbs",
    body: "Each role opens with a clear verb (Led, Shipped, Designed). Keep this pattern across every bullet.",
  },
  {
    id: "dates",
    severity: "STYLE" as Severity,
    icon: "wave" as const,
    title: "Clean chronology",
    body: "Your timeline is easy to scan with no employment gaps. Recruiters can follow your progression instantly.",
  },
  {
    id: "impact",
    severity: "STYLE" as Severity,
    icon: "link" as const,
    title: "Relevant projects",
    body: "The case-study links you added for the fintech redesign are directly relevant to the roles you're applying for.",
  },
];

export const resumeScoreHistory = [
  { month: "JAN", score: 54 },
  { month: "FEB", score: 58 },
  { month: "MAR", score: 63 },
  { month: "APR", score: 71 },
  { month: "MAY", score: 76 },
  { month: "JUN", score: 84 },
];

export const interviewPerformance = {
  score: 78,
  delta: "+15% this month",
  note: "Confidence improving",
  skills: [
    { name: "Communication", value: 82 },
    { name: "Technical Knowledge", value: 74 },
  ],
};

export const achievements = [
  {
    id: "resume",
    title: "Resume Uploaded",
    caption: "Version 4.2 active",
    state: "earned" as const,
  },
  {
    id: "streak",
    title: "3 Weeks Done",
    caption: "Daily consistency streak",
    state: "earned" as const,
  },
  {
    id: "mock",
    title: "First Mock Interview",
    caption: "Complete 1 session to unlock",
    state: "locked" as const,
  },
];

export const profileStats = [
  { label: "JOBS MATCHED", value: "12", note: "3 high-priority matches", tone: "navy" as const },
  { label: "SKILL MASTERY", value: "64%", note: "", tone: "light" as const },
  { label: "NEXT MILESTONE", value: "Behavioral Prep", note: "Estimated: 4 hours", tone: "light" as const },
];

export const jobMatches: JobMatch[] = [
  {
    id: "j1",
    role: "Product Designer",
    company: "Northwind Labs",
    location: "Remote · India",
    salary: "₹18–24 LPA",
    match: 92,
    stack: ["Figma", "Design Systems", "Prototyping"],
    posted: "2 days ago",
  },
  {
    id: "j2",
    role: "UI/UX Designer",
    company: "Fintrail",
    location: "Bengaluru · Hybrid",
    salary: "₹14–20 LPA",
    match: 87,
    stack: ["User Research", "Figma", "Motion"],
    posted: "4 days ago",
  },
  {
    id: "j3",
    role: "Senior Product Designer",
    company: "Cobalt Studio",
    location: "Remote · Global",
    salary: "$70–95k",
    match: 81,
    stack: ["Design Systems", "B2B SaaS", "Webflow"],
    posted: "1 week ago",
  },
  {
    id: "j4",
    role: "Interaction Designer",
    company: "Halcyon",
    location: "Pune · On-site",
    salary: "₹12–16 LPA",
    match: 76,
    stack: ["Prototyping", "After Effects", "Accessibility"],
    posted: "1 week ago",
  },
];
