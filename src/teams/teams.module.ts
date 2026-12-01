import { Module } from '@nestjs/common';
import { TeamsService } from './services/teams/teams.service';
import { TeamsController } from './controller/teams/teams.controller';

@Module({
  providers: [TeamsService],
  controllers: [TeamsController]
})
export class TeamsModule {}
