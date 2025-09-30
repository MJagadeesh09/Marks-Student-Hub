export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty' | 'admin';
  avatar?: string;
  department?: string;
  studentId?: string;
  semester?: number;
  cgpa?: number;
}