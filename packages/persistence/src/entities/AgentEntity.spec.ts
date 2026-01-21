import 'reflect-metadata';
import { AgentEntity } from './AgentEntity';

describe('AgentEntity', () => {
  it('creates entity with defaults', () => {
    const agent = new AgentEntity();
    agent.name = 'Test Agent';
    agent.description = 'A test agent';
    agent.agentType = 'test';

    expect(agent.metadata).toEqual({});
  });
});
