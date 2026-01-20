export interface Task {
    id: number;
    name: string;
    due_date: string;
    status: 'pending' | 'done';
  }
  
  export interface Project {
    id: number;
    name: string;
    description: string;
    tasks: Task[];
  }
  