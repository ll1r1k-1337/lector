import 'reflect-metadata';
import { AgentRepository } from './AgentRepository';
import { AgentEntity } from '../entities/AgentEntity';

describe('AgentRepository', () => {
  const createManager = () => ({
    getMetadata: jest.fn(() => ({ target: AgentEntity })),
    queryRunner: undefined,
  }) as any;

  it('is constructible and extends Repository', () => {
    const repo = new AgentRepository(AgentEntity, createManager());
    expect(repo).toBeInstanceOf(AgentRepository);
  });

  it('has findByType method', async () => {
    const findMock = jest.fn();
    const repo = new AgentRepository(AgentEntity, createManager());
    (repo as any).find = findMock;

    await repo.findByType('planner');

    expect(findMock).toHaveBeenCalledWith({
      where: { agentType: 'planner' },
    });
  });
});
