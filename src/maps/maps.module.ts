import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EventsModule } from '#src/events/events.module.js';

import { UpdaterController } from './controller/updater/updater.controller.js';
import {
  VlrMap,
  VlrMapSchema,
} from './schemas/map.schema.js';
import { MapsService } from './services/maps/maps.service.js';
import { UpdaterService } from './services/updater/updater.service.js';

@Module({
  imports: [
    EventsModule,
    MongooseModule.forFeature([
      { name: VlrMap.name, schema: VlrMapSchema },
    ]),
  ],
  providers: [UpdaterService, MapsService],
  exports: [MapsService],
  controllers: [UpdaterController],
})
export class MapsModule {}
