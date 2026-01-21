import { Module } from '@nestjs/common';
import { OrchestratorModule } from '@lector/core';
import { PersistenceModule } from '@lector/persistence';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    OrchestratorModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'lector.db',
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: true,
      autoLoadEntities: true,
    }),
    PersistenceModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
