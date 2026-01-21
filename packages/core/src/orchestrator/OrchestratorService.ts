import { Injectable, OnModuleInit } from '@nestjs/common';
import { Agent, Task, TaskResult } from '../interfaces';

@Injectable()
export class OrchestratorService implements OnModuleInit {
  private agents: Map<string, Agent> = new Map();

  onModuleInit() {
    console.log('OrchestratorService initialized');
  }

  /**
   * Register a new agent with the orchestrator
   * @param agent - The agent to register
   */
  registerAgent(agent: Agent): void {
    this.agents.set(agent.id, agent);
    console.log(`Agent ${agent.name} registered with ID ${agent.id}`);
  }

  /**
   * Unregister an agent from the orchestrator
   * @param agentId - The ID of the agent to unregister
   */
  unregisterAgent(agentId: string): void {
    if (this.agents.has(agentId)) {
      const agent = this.agents.get(agentId);
      this.agents.delete(agentId);
      console.log(`Agent ${agent?.name || agentId} unregistered`);
    } else {
      console.warn(`Attempted to unregister non-existent agent with ID ${agentId}`);
    }
  }

  /**
   * Submit a task to be executed by an appropriate agent
   * @param task - The task to execute
   * @returns Promise resolving to the task result
   */
  async submitTask(task: Task): Promise<TaskResult> {
    // For now, just assign to first available agent
    // In a real implementation, this would use more sophisticated routing
    const agents = Array.from(this.agents.values());
    
    if (agents.length === 0) {
      return {
        taskId: task.id,
        success: false,
        output: {},
        error: 'No agents available to process task'
      };
    }

    const selectedAgent = agents[0];
    console.log(`Routing task ${task.name} to agent ${selectedAgent.name}`);
    
    try {
      const result = await selectedAgent.execute(task);
      return result;
    } catch (error) {
      console.error(`Error executing task ${task.id}:`, error);
      return {
        taskId: task.id,
        success: false,
        output: {},
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Get a list of all registered agents
   * @returns Array of registered agents
   */
  getAgents(): Agent[] {
    return Array.from(this.agents.values());
  }

  /**
   * Get an agent by ID
   * @param agentId - The ID of the agent to retrieve
   * @returns The agent or undefined if not found
   */
  getAgentById(agentId: string): Agent | undefined {
    return this.agents.get(agentId);
  }
}