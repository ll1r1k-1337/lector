import { Agent } from './agent.interface';
import { Task } from './task.interface';
import { TaskResult } from './task.interface';

/**
 * Interface for the orchestrator that manages agents
 */
export interface Orchestrator {
  /**
   * Register a new agent with the orchestrator
   * @param agent - The agent to register
   */
  registerAgent(agent: Agent): void;
  
  /**
   * Unregister an agent from the orchestrator
   * @param agentId - The ID of the agent to unregister
   */
  unregisterAgent(agentId: string): void;
  
  /**
   * Submit a task to be executed by an appropriate agent
   * @param task - The task to execute
   * @returns Promise resolving to the task result
   */
  submitTask(task: Task): Promise<TaskResult>;
  
  /**
   * Get a list of all registered agents
   * @returns Array of registered agents
   */
  getAgents(): Agent[];
}