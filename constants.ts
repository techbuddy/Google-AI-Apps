
import { Employee, Course } from './types';

export const COURSES: Course[] = [
  { id: 'HSE001', name: 'General Safety Induction', description: 'Basic safety principles for all employees.', category: 'Safety', durationHours: 2 },
  { id: 'HSE002', name: 'Fire Safety and Evacuation', description: 'Procedures for fire emergencies and building evacuation.', category: 'Safety', durationHours: 4 },
  { id: 'HSE003', name: 'First Aid and CPR', description: 'Certified training for providing immediate medical assistance.', category: 'Health', durationHours: 8 },
  { id: 'HSE004', name: 'Working at Heights', description: 'Safety protocols for tasks performed at an elevated position.', category: 'Safety', durationHours: 6 },
  { id: 'HSE005', name: 'Hazardous Materials Handling', description: 'Proper handling and storage of hazardous substances.', category: 'Environment', durationHours: 8 },
  { id: 'HSE006', name: 'Ergonomics in the Workplace', description: 'Setting up workstations to prevent musculoskeletal injuries.', category: 'Health', durationHours: 2 },
  { id: 'HSE007', name: 'Environmental Waste Management', description: 'Procedures for sorting and disposing of waste responsibly.', category: 'Environment', durationHours: 3 },
  { id: 'HSE008', name: 'Lockout/Tagout Procedures', description: 'Safety procedures for machinery and equipment servicing.', category: 'Safety', durationHours: 4 },
];

export const EMPLOYEES: Employee[] = [
  {
    id: 'EMP001',
    name: 'Alice Johnson',
    role: 'Site Engineer',
    department: 'Engineering',
    avatarUrl: 'https://picsum.photos/seed/alice/200',
    trainingRecords: [
      { courseId: 'HSE001', courseName: 'General Safety Induction', status: 'Completed', completionDate: '2023-11-15', expiryDate: '2024-11-15', score: 95 },
      { courseId: 'HSE004', courseName: 'Working at Heights', status: 'Completed', completionDate: '2023-09-01', expiryDate: '2024-09-01', score: 88 },
      { courseId: 'HSE008', courseName: 'Lockout/Tagout Procedures', status: 'In Progress' },
    ],
  },
  {
    id: 'EMP002',
    name: 'Bob Williams',
    role: 'Chemical Technician',
    department: 'Laboratory',
    avatarUrl: 'https://picsum.photos/seed/bob/200',
    trainingRecords: [
      { courseId: 'HSE001', courseName: 'General Safety Induction', status: 'Completed', completionDate: '2024-01-20', expiryDate: '2025-01-20', score: 92 },
      { courseId: 'HSE005', courseName: 'Hazardous Materials Handling', status: 'Completed', completionDate: '2024-02-10', expiryDate: '2025-02-10', score: 98 },
      { courseId: 'HSE003', courseName: 'First Aid and CPR', status: 'Overdue' },
    ],
  },
  {
    id: 'EMP003',
    name: 'Charlie Brown',
    role: 'Office Manager',
    department: 'Administration',
    avatarUrl: 'https://picsum.photos/seed/charlie/200',
    trainingRecords: [
      { courseId: 'HSE001', courseName: 'General Safety Induction', status: 'Completed', completionDate: '2024-03-05', expiryDate: '2025-03-05', score: 100 },
      { courseId: 'HSE002', courseName: 'Fire Safety and Evacuation', status: 'Completed', completionDate: '2024-03-05', expiryDate: '2025-03-05', score: 94 },
      { courseId: 'HSE006', courseName: 'Ergonomics in the Workplace', status: 'In Progress' },
    ],
  },
  {
    id: 'EMP004',
    name: 'Diana Prince',
    role: 'Construction Worker',
    department: 'Operations',
    avatarUrl: 'https://picsum.photos/seed/diana/200',
    trainingRecords: [
      { courseId: 'HSE001', courseName: 'General Safety Induction', status: 'Completed', completionDate: '2023-12-01', expiryDate: '2024-12-01', score: 89 },
      { courseId: 'HSE004', courseName: 'Working at Heights', status: 'Overdue' },
      { courseId: 'HSE008', courseName: 'Lockout/Tagout Procedures', status: 'Overdue' },
      { courseId: 'HSE002', courseName: 'Fire Safety and Evacuation', status: 'In Progress' },
    ],
  },
];
