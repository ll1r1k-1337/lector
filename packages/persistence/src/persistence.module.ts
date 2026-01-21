import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgentEntity } from './entities/AgentEntity';
import { TaskEntity } from './entities/TaskEntity';
import { AgentRepository } from './repositories/AgentRepository';
import { TaskRepository } from './repositories/TaskRepository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AgentEntity, 
      TaskEntity,
      AgentRepository,
      TaskRepository
    ])
  ],
  providers: [
    AgentRepository,
    TaskRepository
  ],
  exports: [
    TypeOrmModule,
    AgentRepository,
    TaskRepository
  ],
})
export class PersistenceModule {}

// Export commonly used entities and repositories through index.ts