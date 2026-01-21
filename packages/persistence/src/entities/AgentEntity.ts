import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from './BaseEntity';

/**
 * Entity for storing agent information
 */
@Entity('agents')
@Index(['name'])
export class AgentEntity extends BaseEntity {
  @Column()
  name!: string;

  @Column()
  description!: string;

  @Column('simple-json')
  metadata: Record<string, any> = {};

  @Column()
  agentType!: string;
}