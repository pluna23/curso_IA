export type TaskStatus = 'pending' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt?: string;
  iceScore?: number;
}

export interface GeminiAnalysis {
  iceScore: number;
  explanation: string;
}
