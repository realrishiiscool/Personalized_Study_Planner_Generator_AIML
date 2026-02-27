export interface Topic {
  id: string;
  name: string;
  completed: boolean;
}

export interface Subject {
  id: string;
  name: string;
  difficulty: number;
  examDate: string;
  topics: Topic[];
  color: string;
}

export interface StudyTask {
  id: string;
  subjectId: string;
  subjectName: string;
  topic: string;
  duration: string;
  timeSlot: string;
  completed: boolean;
  color: string;
}

export interface Exam {
  id: string;
  subject: string;
  date: string;
  daysLeft: number;
  color: string;
}

export const subjects: Subject[] = [
  {
    id: "1",
    name: "Mathematics",
    difficulty: 4,
    examDate: "2026-03-15",
    color: "hsl(221 83% 53%)",
    topics: [
      { id: "1a", name: "Linear Algebra", completed: true },
      { id: "1b", name: "Calculus II", completed: true },
      { id: "1c", name: "Probability", completed: false },
      { id: "1d", name: "Statistics", completed: false },
      { id: "1e", name: "Differential Equations", completed: false },
    ],
  },
  {
    id: "2",
    name: "Physics",
    difficulty: 3,
    examDate: "2026-03-18",
    color: "hsl(150 60% 48%)",
    topics: [
      { id: "2a", name: "Thermodynamics", completed: true },
      { id: "2b", name: "Optics", completed: false },
      { id: "2c", name: "Electromagnetism", completed: false },
      { id: "2d", name: "Quantum Basics", completed: false },
    ],
  },
  {
    id: "3",
    name: "Computer Science",
    difficulty: 2,
    examDate: "2026-03-22",
    color: "hsl(270 60% 58%)",
    topics: [
      { id: "3a", name: "Data Structures", completed: true },
      { id: "3b", name: "Algorithms", completed: true },
      { id: "3c", name: "Databases", completed: true },
      { id: "3d", name: "Networking", completed: false },
    ],
  },
  {
    id: "4",
    name: "Chemistry",
    difficulty: 3,
    examDate: "2026-03-25",
    color: "hsl(38 92% 50%)",
    topics: [
      { id: "4a", name: "Organic Chemistry", completed: false },
      { id: "4b", name: "Inorganic Chemistry", completed: true },
      { id: "4c", name: "Physical Chemistry", completed: false },
    ],
  },
];

export const todaysTasks: StudyTask[] = [
  { id: "t1", subjectId: "1", subjectName: "Mathematics", topic: "Probability", duration: "1.5h", timeSlot: "9:00 AM", completed: false, color: "hsl(221 83% 53%)" },
  { id: "t2", subjectId: "2", subjectName: "Physics", topic: "Optics", duration: "1h", timeSlot: "11:00 AM", completed: false, color: "hsl(150 60% 48%)" },
  { id: "t3", subjectId: "3", subjectName: "Computer Science", topic: "Networking", duration: "1h", timeSlot: "2:00 PM", completed: true, color: "hsl(270 60% 58%)" },
  { id: "t4", subjectId: "4", subjectName: "Chemistry", topic: "Organic Chemistry", duration: "1.5h", timeSlot: "4:00 PM", completed: false, color: "hsl(38 92% 50%)" },
];

export const upcomingExams: Exam[] = [
  { id: "e1", subject: "Mathematics", date: "Mar 15", daysLeft: 16, color: "hsl(221 83% 53%)" },
  { id: "e2", subject: "Physics", date: "Mar 18", daysLeft: 19, color: "hsl(150 60% 48%)" },
  { id: "e3", subject: "Computer Science", date: "Mar 22", daysLeft: 23, color: "hsl(270 60% 58%)" },
  { id: "e4", subject: "Chemistry", date: "Mar 25", daysLeft: 26, color: "hsl(38 92% 50%)" },
];

export const weeklyStudyHours = [
  { day: "Mon", hours: 4 },
  { day: "Tue", hours: 5 },
  { day: "Wed", hours: 3 },
  { day: "Thu", hours: 6 },
  { day: "Fri", hours: 4.5 },
  { day: "Sat", hours: 2 },
  { day: "Sun", hours: 3 },
];

export const calendarEvents: Record<string, StudyTask[]> = {
  "2026-02-27": todaysTasks,
  "2026-02-28": [
    { id: "c1", subjectId: "1", subjectName: "Mathematics", topic: "Statistics", duration: "2h", timeSlot: "9:00 AM", completed: false, color: "hsl(221 83% 53%)" },
    { id: "c2", subjectId: "2", subjectName: "Physics", topic: "Electromagnetism", duration: "1.5h", timeSlot: "2:00 PM", completed: false, color: "hsl(150 60% 48%)" },
  ],
  "2026-03-01": [
    { id: "c3", subjectId: "3", subjectName: "Computer Science", topic: "Networking", duration: "1h", timeSlot: "10:00 AM", completed: false, color: "hsl(270 60% 58%)" },
    { id: "c4", subjectId: "4", subjectName: "Chemistry", topic: "Physical Chemistry", duration: "1.5h", timeSlot: "1:00 PM", completed: false, color: "hsl(38 92% 50%)" },
  ],
};
