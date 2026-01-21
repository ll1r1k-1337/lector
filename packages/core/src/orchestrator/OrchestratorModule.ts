import { Module } from '@nestjs/common';
import { OrchestratorService } from './OrchestratorService';

@Module({
  providers: [OrchestratorService],
  exports: [OrchestratorService],
})
export class OrchestratorModule {}

// Re-export the service for convenience
export * from './OrchestratorService';