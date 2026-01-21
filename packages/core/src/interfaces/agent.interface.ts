import { Task, TaskResult } from './task.interface';

/**
 * Interface for an AI agent in the multi-agent system
 */
export interface Agent {
  id: string;
  name: string;
  description: string;
  
  /**
   * Execute a task and return the result
   * @param task - The task to execute
   * @returns The result of the task execution
   */
  execute(task: Task): Promise<TaskResult>;
}