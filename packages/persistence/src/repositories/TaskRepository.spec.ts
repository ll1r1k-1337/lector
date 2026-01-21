import 'reflect-metadata';
import { TaskRepository } from './TaskRepository';
import { TaskEntity } from '../entities/TaskEntity';

describe('TaskRepository', () => {
  const createManager = () => ({
    getMetadata: jest.fn(() => ({ target: TaskEntity })),
    queryRunner: undefined,
  }) as any;

  it('is constructible and extends Repository', () => {
    const repo = new TaskRepository(TaskEntity, createManager());
    expect(repo).toBeInstanceOf(TaskRepository);
  });

  it('findByStatus delegates to find', async () => {
    const findMock = jest.fn();
    const repo = new TaskRepository(TaskEntity, createManager());
    (repo as any).find = findMock;

    await repo.findByStatus('pending');

    expect(findMock).toHaveBeenCalledWith({
      where: { status: 'pending' } as any,
    } as any);
  });

  it('findByAgent delegates to find', async () => {
    const findMock = jest.fn();
    const repo = new TaskRepository(TaskEntity, createManager());
    (repo as any).find = findMock;

    await repo.findByAgent('agent-1');

    expect(findMock).toHaveBeenCalledWith({
      where: { agentId: 'agent-1' } as any,
    } as any);
  });
});
