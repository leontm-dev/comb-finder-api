import { Module } from '@nestjs/common';
import { TeamsService } from './services/teams/teams.service.js';
import { TeamsController } from './controller/teams/teams.controller.js';
import { EventsModule } from '#src/events/events.module.js';
import { MapsModule } from '#src/maps/maps.module.js';

@Module({
  imports: [EventsModule, MapsModule],
  providers: [TeamsService],
  controllers: [TeamsController],
})
export class TeamsModule {}
