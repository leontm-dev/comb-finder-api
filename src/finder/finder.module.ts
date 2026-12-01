import { Module } from '@nestjs/common';
import { EventsModule } from '#src/events/events.module.js';
import { MapsModule } from '#src/maps/maps.module.js';

import { FinderController } from './controller/finder/finder.controller.js';
import { FinderService } from './services/finder/finder.service.js';
import { TrendingService } from './services/trending/trending.service.js';
import { TrendingController } from './controller/trending/trending.controller.js';

@Module({
  imports: [EventsModule, MapsModule],
  providers: [FinderService, TrendingService],
  controllers: [FinderController, TrendingController],
})
export class FinderModule {}
