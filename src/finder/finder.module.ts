import { Module } from '@nestjs/common';
import { EventsModule } from '#src/events/events.module.js';
import { MapsModule } from '#src/maps/maps.module.js';

import { FinderController } from './controller/finder/finder.controller.js';
import { FinderService } from './services/finder/finder.service.js';

@Module({
  imports: [EventsModule, MapsModule],
  providers: [FinderService],
  controllers: [FinderController],
})
export class FinderModule {}
