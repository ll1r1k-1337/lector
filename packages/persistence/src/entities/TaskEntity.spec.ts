import 'reflect-metadata';
import { TaskEntity } from './TaskEntity';
import { AgentEntity } from './AgentEntity';

describe('TaskEntity', () => {
  it('creates entity with defaults', () => {
    const task = new TaskEntity();
    task.name = 'Test Task';
    task.description = 'A test task';
    task.payload = { foo: 'bar' };
    task.agentId = 'agent-1';

    expect(task.status).toBe('pending');
    expect(task.result).toEqual({});
  });

  it('assigns agent relation', () => {
    const task = new TaskEntity();
    const agent = new AgentEntity();
    agent.id = 'agent-1';
    task.agent = agent;
    task.agentId = agent.id;

    expect(task.agent).toBe(agent);
    expect(task.agentId).toBe('agent-1');
  });
});
