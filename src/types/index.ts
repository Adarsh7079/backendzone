export interface Problem {
  _id: string;
  problem: string;
  practiceUrl: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  topic: string;
  isPaid: boolean;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}
