import { Module } from '@nestjs/common';
import { FindService } from './services/find/find.service.js';
import { FindController } from './controller/find/find.controller.js';
import { MapsModule } from '#src/maps/maps.module.js';
import { EventsModule } from '#src/events/events.module.js';

@Module({
  imports: [MapsModule, EventsModule],
  providers: [FindService],
  controllers: [FindController],
  exports: [FindService],
})
export class FindModule {}
