export interface ApiTask {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
  fetchedAt?: string;
}

export interface LocalTask {
  id: number;
  title: string;
  completed: boolean;
  isLocal: true;
  createdAt: string;
}

export type Task = ApiTask | LocalTask;

export type FilterType = 'all' | 'pending' | 'completed';

export function isLocalTask(task: Task): task is LocalTask {
  return (task as LocalTask).isLocal === true;
}

export function isApiTask(task: Task): task is ApiTask {
  return (task as LocalTask).isLocal !== true;
}

export function getTaskDate(task: Task): string | undefined {
  return isLocalTask(task) ? task.createdAt : task.fetchedAt;
}
