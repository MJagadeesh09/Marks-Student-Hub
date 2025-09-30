export interface Achievement {
  id: string;
  title: string;
  type: 'conference' | 'certification' | 'competition' | 'internship' | 'volunteer' | 'workshop' | 'leadership';
  description: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  documents?: string[];
  approvedBy?: string;
  points: number;
}