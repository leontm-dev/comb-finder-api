import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { EventsController } from './controller/events/events.controller.js';
import { UpdaterController } from './controller/updater/updater.controller.js';
import {
  VlrEvent,
  VlrEventSchema,
} from './schemas/event.schema.js';
import { EventsService } from './services/events/events.service.js';
import { UpdaterService } from './services/updater/updater.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { schema: VlrEventSchema, name: VlrEvent.name },
    ]),
  ],
  providers: [UpdaterService, EventsService],
  controllers: [EventsController, UpdaterController],
  exports: [EventsService],
})
export class EventsModule {}
