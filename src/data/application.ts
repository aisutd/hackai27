/**
 * HackAI 2027 application: every question, option and caption, verbatim from the Figma pages.
 * Field ids follow prisma/schema.prisma (User + HackerApplication) where a column exists;
 * everything else is meant for HackerApplication.answersJson.
 */

export const APPLY_LINKS = {
  codeOfConduct: "#", // PLACEHOLDER: Code of Conduct URL
  terms: "#", // PLACEHOLDER: Terms & Conditions URL
  submit: "/api/applications/submit",
};

export type Application = {
  // Page 1 · identity
  firstName: string;
  lastName: string;
  email: string;
  utdNetId: string;
  utdEmail: string;
  school: string;
  schoolchoice: string;
  major: string;
  year: string;
  linkedin: string;
  github: string;
  website: string;
  discordTag: string;
  race: string;
  gender: string;
  isOver18: boolean;
  // Page 2 · experience
  aiExperience: string;
  hackathonsAttended: string;
  lookingForJobs: string;
  shareResumeWithSponsors: boolean,
  // Page 3 · story
  spark: string;
  aiInterest: string;
  superpower: string;
  // Page 4 · weekend
  team: string;
  teamMembers: string[];
  shirtSize: string;
  dietaryRestrictions: string[];
  dietaryNotes: string;
  referral: string[];
  referralOther: string;
  workshopTopic: string;
  anythingElse: string;
  pictureRelease: boolean;
  agreedToTerms: boolean;
};

export const EMPTY_APPLICATION: Application = {
  firstName: "",
  lastName: "",
  email: "",
  utdNetId: "",
  utdEmail: "",
  school: "",
  schoolchoice: "",
  major: "",
  year: "",
  linkedin: "",
  github: "",
  website: "",
  discordTag: "",
  race: "",
  gender: "",
  isOver18: false,
  aiExperience: "",
  hackathonsAttended: "",
  lookingForJobs: "",
  shareResumeWithSponsors: false,
  spark: "",
  aiInterest: "",
  superpower: "",
  team: "",
  teamMembers: [],
  shirtSize: "",
  dietaryRestrictions: [],
  dietaryNotes: "",
  referral: [],
  referralOther: "",
  workshopTopic: "",
  anythingElse: "",
  pictureRelease: false,
  agreedToTerms: false,
};

export const ESSAY_MAX = 1500;

export const UTD_SCHOOL = "University of Texas at Dallas";
export const SCHOOL_OTHER = "Other";
export const SCHOOL_OPTIONS = [UTD_SCHOOL, SCHOOL_OTHER] as const;

// PLACEHOLDER: the Figma shows only "Select your primary major"; confirm this list with the team.
export const MAJORS = [
  "Computer Science",
  "Software Engineering",
  "Computer Engineering",
  "Electrical Engineering",
  "Data Science",
  "Mathematics",
  "Statistics",
  "Information Technology & Systems",
  "Business Analytics",
  "Cognitive Science",
  "Biomedical Engineering",
  "Mechanical Engineering",
  "Physics",
  "Other",
];

export const YEARS = ["Freshman", "Sophomore", "Junior", "Senior", "Graduate"];

export const RACES = [
  "American Indian or Alaska Native",
  "Asian",
  "Black or African American",
  "Hispanic or Latino",
  "Native Hawaiian or Other Pacific Islander",
  "White or Caucasian",
  "Mixed or Other",
  "Prefer not to answer",
];

export const GENDERS = ["Male", "Female", "Other", "Prefer not to answer"];

export const AI_EXPERIENCE = [
  "Never used AI",
  "Attended AI workshops or had basic, non-hands-on exposure",
  "Used LLMs (like ChatGPT), AI image generators, or similar tools",
  "Used AI in personal, class, or extracurricular projects beyond general-purpose AI tools",
  "Used AI in a professional or research setting beyond general-purpose AI tools",
];

export const HACKATHONS = ["0", "1", "2", "3+"];
export const YES_NO = ["Yes", "No"];

export const TEAMS = ["I have a team", "I need a team", "I am going solo"];
/** Values map to the ShirtSize enum (2XL → XXL) on submit. */
export const SHIRTS = ["S", "M", "L", "XL", "2XL"];

export const DIETARY = [
  "Vegetarian",
  "Gluten free",
  "Lactose intolerance",
  "Kosher",
  "Vegan",
  "Peanut allergy",
  "Halal",
  "Other",
];

export const REFERRALS = [
  "Friend",
  "Flyer",
  "LinkedIn",
  "Reddit",
  "Email",
  "Discord",
  "AIS Officer",
  "Facebook",
  "Instagram",
  "Professor",
  "AIS Website",
  "Other",
];

/** Book pages: 0 is the cover, 1–4 the form, 5 the "submitted" page. */
export const CHAPTERS = [
  { n: 1, title: "WHO'S IN THIS UNIVERSE?" },
  { n: 2, title: "WHAT HAVE YOU BUILT WITH?" },
  { n: 3, title: "TELL US YOUR STORY" },
  { n: 4, title: "PLAN YOUR WEEKEND" },
] as const;

/**
 * TESTING MODE. While true: no answer is required, and Submit goes straight to the
 * "submitted" page without sending it. Keep false once applications are open.
 */
export const APPLY_TESTING = false;

/** A resume must be attached before an application can be submitted. */
export const RESUME_REQUIRED = true;

/** Required fields per page, checked before turning to the next one (unless APPLY_TESTING). */
export const REQUIRED: Record<number, (keyof Application)[]> = {
  1: ["firstName", "lastName", "email", "major", "year", "discordTag", "race", "gender", "isOver18"],
  2: ["aiExperience", "hackathonsAttended", "lookingForJobs"],
  3: ["spark", "aiInterest", "superpower"],
  4: ["team", "shirtSize", "referral", "agreedToTerms"],
};
