import { EntityRepository, Repository } from 'typeorm';
import { AgentEntity } from '../entities/AgentEntity';

/**
 * Repository for agent entities
 */
@EntityRepository(AgentEntity)
export class AgentRepository extends Repository<AgentEntity> {
  // Custom query methods can be added here
  
  /**
   * Find agents by type
   * @param type - The agent type to search for
   * @returns Array of agents matching the type
   */
  async findByType(type: string): Promise<AgentEntity[]> {
    return this.find({
      where: { agentType: type }
    });
  }
}