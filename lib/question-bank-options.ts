export const PAPER_EXAM_TYPE = {
  catOne: "CAT-I",
  catTwo: "CAT-II",
  final: "FAT",
  quiz: "Quiz"
} as const;

export const SUBMISSION_EXAM_TYPE = {
  ...PAPER_EXAM_TYPE,
  other: "Other"
} as const;

export const PAPER_EXAM_TYPES = [
  PAPER_EXAM_TYPE.catOne,
  PAPER_EXAM_TYPE.catTwo,
  PAPER_EXAM_TYPE.final,
  PAPER_EXAM_TYPE.quiz
] as const;

export const SUBMISSION_EXAM_TYPES = [
  ...PAPER_EXAM_TYPES,
  SUBMISSION_EXAM_TYPE.other
] as const;

export const SEMESTER = {
  fall: "Fall",
  winter: "Winter"
} as const;

export const SEMESTERS = [SEMESTER.fall, SEMESTER.winter] as const;

export const ACADEMIC_YEARS = [
  "2026",
  "2025",
  "2024",
  "2023",
  "2022"
] as const;

export const QUEUE_STATUS = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected"
} as const;

export const QUEUE_STATUSES = [
  QUEUE_STATUS.pending,
  QUEUE_STATUS.approved,
  QUEUE_STATUS.rejected
] as const;
export const ALL_QUEUE_FILTER = "All" as const;

export const QUEUE_FILTERS = [
  ...QUEUE_STATUSES,
  ALL_QUEUE_FILTER
] as const;

export const SORT_OPTIONS = [
  { value: "recent", label: "Latest year" },
  { value: "course", label: "Course code" }
] as const;

export const DEFAULT_SORT_OPTION = SORT_OPTIONS[0].value;
export const ALL_FILTER_VALUE = "all" as const;
export type PaperExamType = (typeof PAPER_EXAM_TYPES)[number];
export type SubmissionExamType = (typeof SUBMISSION_EXAM_TYPES)[number];
export type Semester = (typeof SEMESTERS)[number];
export type QueueStatus = (typeof QUEUE_STATUS)[keyof typeof QUEUE_STATUS];
export type QueueFilter = (typeof QUEUE_FILTERS)[number];

export const DEFAULT_EXAM_TYPE = PAPER_EXAM_TYPE.final satisfies PaperExamType;
export const DEFAULT_SEMESTER = SEMESTER.winter satisfies Semester;
export const DEFAULT_ACADEMIC_YEAR = ACADEMIC_YEARS[0];
export const DEFAULT_QUEUE_STATUS = QUEUE_STATUS.pending;
