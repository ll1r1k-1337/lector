import { Entity, Column, Index, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './BaseEntity';
import { AgentEntity } from './AgentEntity';

/**
 * Entity for storing task information
 */
@Entity('tasks')
@Index(['name'])
@Index(['status'])
@Index(['createdAt'])
export class TaskEntity extends BaseEntity {
  @Column()
  name!: string;

  @Column()
  description!: string;

  @Column('simple-json')
  payload!: Record<string, any>;

  @Column({ default: 'pending' })
  status: 'pending' | 'in_progress' | 'completed' | 'failed' = 'pending';

  @Column('simple-json')
  result: Record<string, any> = {};

  @Column()
  agentId!: string;

  @ManyToOne(() => AgentEntity)
  @JoinColumn({ name: 'agentId' })
  agent!: AgentEntity;
}
