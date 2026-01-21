import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { OrchestratorService } from '@lector/core';
import { Task } from '@lector/core';
import { v4 as uuidv4 } from 'uuid';

async function bootstrap() {
  // Create NestJS application
  const app = await NestFactory.create(AppModule);
  
  // Get the orchestrator service
  const orchestrator = app.get(OrchestratorService);
  
  // Log available agents
  console.log('Available agents:', orchestrator.getAgents().map(a => a.name));
  
  // Create a sample task
  const task: Task = {
    id: uuidv4(),
    name: 'Research Task',
    description: 'Research information about multi-agent systems',
    payload: {
      input: 'What are multi-agent AI systems and how do they work?'
    }
  };
  
  // Submit the task
  console.log('\nSubmitting task:', task.name);
  console.log('Description:', task.description);
  
  const result = await orchestrator.submitTask(task);
  
  // Display the result
  console.log('\nTask completed:', result.success ? 'Success' : 'Failed');
  if (result.success) {
    console.log('Result:', result.output.response);
  } else {
    console.log('Error:', result.error);
  }
  
  await app.close();
}

bootstrap();