import { EntityRepository, Repository, FindOptionsWhere } from 'typeorm';
import { TaskEntity } from '../entities/TaskEntity';

/**
 * Repository for task entities
 */
@EntityRepository(TaskEntity)
export class TaskRepository extends Repository<TaskEntity> {
  // Custom query methods can be added here
  
  /**
   * Find tasks by status
   * @param status - The status to search for
   * @returns Array of tasks with the specified status
   */
  async findByStatus(status: 'pending' | 'in_progress' | 'completed' | 'failed'): Promise<TaskEntity[]> {
    return this.find({
      where: { status } as FindOptionsWhere<TaskEntity>
    } as any) as Promise<TaskEntity[]>;
  }
  
  /**
   * Find tasks by agent
   * @param agentId - The ID of the agent
   * @returns Array of tasks assigned to the agent
   */
  async findByAgent(agentId: string): Promise<TaskEntity[]> {
    return this.find({
      where: { agentId } as FindOptionsWhere<TaskEntity>
    } as any) as Promise<TaskEntity[]>;
  }
}