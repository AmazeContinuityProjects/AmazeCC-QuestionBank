import type {
  PaperExamType,
  QueueStatus,
  Semester,
  SubmissionExamType
} from "@/lib/question-bank-options";
import {
  PAPER_EXAM_TYPE,
  QUEUE_STATUS,
  SEMESTER,
  SUBMISSION_EXAM_TYPE
} from "@/lib/question-bank-options";

export type Course = {
  code: string;
  name: string;
  regulation: string;
  type: "Theory Only" | "Embedded Theory and Lab";
};

export type Paper = {
  id: string;
  caseNumber: number;
  title: string;
  course: Course;
  examType: PaperExamType;
  year: number;
  semester: Semester;
  url: string;
};

export const courses: Course[] = [
  {
    code: "BAPHY100",
    name: "Engineering Physics",
    regulation: "ACE 5.0",
    type: "Theory Only"
  },
  {
    code: "BACSE208",
    name: "Theory of Computation and Compiler Design",
    regulation: "ACE 5.0",
    type: "Theory Only"
  },
  {
    code: "BAMAT205",
    name: "Applied Mathematics",
    regulation: "ACE 5.0",
    type: "Theory Only"
  },
  {
    code: "BAECM301",
    name: "Electronic Circuits",
    regulation: "ACE 5.0",
    type: "Theory Only"
  },
  {
    code: "BACSE205",
    name: "Computer Architecture",
    regulation: "ACE 5.0",
    type: "Embedded Theory and Lab"
  },
  {
    code: "BAMAT101",
    name: "Calculus for Engineers",
    regulation: "ACE 5.0",
    type: "Theory Only"
  }
];

const coursesByCode = new Map(
  courses.map(course => [course.code, course] as const)
);

function getCourse(code: string): Course {
  const course = coursesByCode.get(code);
  if (!course) {
    throw new Error(`Unknown course code in mock data: ${code}`);
  }
  return course;
}

export const papers: Paper[] = [
  {
    id: "P-001",
    caseNumber: 48271,
    title: "CAT-I Question Paper",
    course: getCourse("BAPHY100"),
    examType: PAPER_EXAM_TYPE.catOne,
    year: 2026,
    semester: SEMESTER.fall,
    url: "https://example.com/sample-paper-1"
  },
  {
    id: "P-002",
    caseNumber: 73604,
    title: "FAT Question Paper",
    course: getCourse("BACSE208"),
    examType: PAPER_EXAM_TYPE.final,
    year: 2026,
    semester: SEMESTER.winter,
    url: "https://example.com/sample-paper-2"
  },
  {
    id: "P-003",
    caseNumber: 19583,
    title: "CAT-II Question Paper",
    course: getCourse("BAMAT205"),
    examType: PAPER_EXAM_TYPE.catTwo,
    year: 2025,
    semester: SEMESTER.fall,
    url: "https://example.com/sample-paper-3"
  },
  {
    id: "P-004",
    caseNumber: 86429,
    title: "FAT Question Paper",
    course: getCourse("BAECM301"),
    examType: PAPER_EXAM_TYPE.final,
    year: 2025,
    semester: SEMESTER.winter,
    url: "https://example.com/sample-paper-4"
  },
  {
    id: "P-005",
    caseNumber: 52716,
    title: "CAT-I Question Paper",
    course: getCourse("BACSE205"),
    examType: PAPER_EXAM_TYPE.catOne,
    year: 2026,
    semester: SEMESTER.winter,
    url: "https://example.com/sample-paper-5"
  },
  {
    id: "P-006",
    caseNumber: 30948,
    title: "CAT-II Question Paper",
    course: getCourse("BAMAT101"),
    examType: PAPER_EXAM_TYPE.catTwo,
    year: 2024,
    semester: SEMESTER.fall,
    url: "https://example.com/sample-paper-6"
  }
];

export type QueueItem = {
  id: string;
  title: string;
  courseCode: string;
  exam: SubmissionExamType;
  semester: Semester;
  year: string;
  submittedBy: string;
  submittedAt: string;
  url: string;
  status: QueueStatus;
};

export const mockQueue: QueueItem[] = [
  {
    id: "Q-014",
    title: "CAT-II Question Paper",
    courseCode: getCourse("BACSE208").code,
    exam: PAPER_EXAM_TYPE.catTwo,
    semester: SEMESTER.winter,
    year: "2026",
    submittedBy: "Student contributor",
    submittedAt: "Today",
    url: "https://example.com/submission-14",
    status: QUEUE_STATUS.pending
  },
  {
    id: "Q-013",
    title: "FAT Question Paper",
    courseCode: getCourse("BAPHY100").code,
    exam: PAPER_EXAM_TYPE.final,
    semester: SEMESTER.fall,
    year: "2025",
    submittedBy: "Student contributor",
    submittedAt: "Yesterday",
    url: "https://example.com/submission-13",
    status: QUEUE_STATUS.pending
  },
  {
    id: "Q-012",
    title: "CAT-I Question Paper",
    courseCode: getCourse("BAMAT205").code,
    exam: PAPER_EXAM_TYPE.catOne,
    semester: SEMESTER.fall,
    year: "2025",
    submittedBy: "Student contributor",
    submittedAt: "18 Dec 2026",
    url: "https://example.com/submission-12",
    status: QUEUE_STATUS.approved
  },
  {
    id: "Q-011",
    title: "Lab Assessment",
    courseCode: getCourse("BACSE205").code,
    exam: SUBMISSION_EXAM_TYPE.other,
    semester: SEMESTER.winter,
    year: "2026",
    submittedBy: "Student contributor",
    submittedAt: "17 Dec 2026",
    url: "https://example.com/submission-11",
    status: QUEUE_STATUS.rejected
  }
];