/**
 * Interface for a task in the system
 */
export interface Task {
  id: string;
  name: string;
  description: string;
  payload: Record<string, any>;
}

/**
 * Interface for a task result
 */
export interface TaskResult {
  taskId: string;
  success: boolean;
  output: Record<string, any>;
  error?: string;
}