import { OrchestratorService } from './OrchestratorService';
import { Agent, Task, TaskResult } from '../interfaces';

const createAgent = (overrides: Partial<Agent> = {}): Agent => ({
  id: 'agent-1',
  name: 'Test Agent',
  description: 'A test agent',
  execute: jest.fn(async (task: Task): Promise<TaskResult> => ({
    taskId: task.id,
    success: true,
    output: { echoed: task.payload },
  })),
  ...overrides,
});

const createTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'task-1',
  name: 'Test Task',
  description: 'A task for testing',
  payload: { hello: 'world' },
  ...overrides,
});

describe('OrchestratorService', () => {
  let orchestrator: OrchestratorService;

  beforeEach(() => {
    orchestrator = new OrchestratorService();
  });

  it('registers and retrieves agents', () => {
    const agent = createAgent();
    orchestrator.registerAgent(agent);

    expect(orchestrator.getAgents()).toContain(agent);
    expect(orchestrator.getAgentById(agent.id)).toBe(agent);
  });

  it('unregisters agents', () => {
    const agent = createAgent();
    orchestrator.registerAgent(agent);

    orchestrator.unregisterAgent(agent.id);

    expect(orchestrator.getAgents()).toHaveLength(0);
    expect(orchestrator.getAgentById(agent.id)).toBeUndefined();
  });

  it('returns failure when no agents available', async () => {
    const task = createTask();

    const result = await orchestrator.submitTask(task);

    expect(result).toEqual({
      taskId: task.id,
      success: false,
      output: {},
      error: 'No agents available to process task',
    });
  });

  it('routes task to first registered agent and returns result', async () => {
    const agent = createAgent();
    orchestrator.registerAgent(agent);
    const task = createTask();

    const result = await orchestrator.submitTask(task);

    expect(agent.execute).toHaveBeenCalledWith(task);
    expect(result).toEqual({
      taskId: task.id,
      success: true,
      output: { echoed: task.payload },
    });
  });

  it('returns failure result when agent execution throws', async () => {
    const agent = createAgent({
      execute: jest.fn(async () => {
        throw new Error('boom');
      }),
    });
    orchestrator.registerAgent(agent);
    const task = createTask();

    const result = await orchestrator.submitTask(task);

    expect(result.success).toBe(false);
    expect(result.error).toBe('boom');
  });
});
