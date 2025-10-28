
export interface TrainingRecord {
  courseId: string;
  courseName: string;
  status: 'Completed' | 'In Progress' | 'Overdue';
  completionDate?: string;
  expiryDate?: string;
  score?: number;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  avatarUrl: string;
  trainingRecords: TrainingRecord[];
}

export interface Course {
  id: string;
  name: string;
  description: string;
  category: 'Safety' | 'Health' | 'Environment' | 'General';
  durationHours: number;
}

export interface GeneratedPlanItem {
    courseName: string;
    reason: string;
}

export interface QuizQuestion {
    question: string;
    options: string[];
    answer: string;
}
