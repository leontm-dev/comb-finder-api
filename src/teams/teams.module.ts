import { Module } from '@nestjs/common';
import { TeamsService } from './services/teams/teams.service.js';
import { TeamsController } from './controller/teams/teams.controller.js';

@Module({
  providers: [TeamsService],
  controllers: [TeamsController],
})
export class TeamsModule {}
