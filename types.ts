
export interface Task {
  id: string;
  day: string;
  emoji: string;
  label: string;
  details: string;
  completed: boolean;
}

export interface Week {
  id: number;
  title: string;
  tasks: Task[];
}

export interface PlannerState {
  userName: string;
  startDate: string;
  weeks: Week[];
}
