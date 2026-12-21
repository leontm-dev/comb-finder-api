import { createMock } from '@golevelup/ts-vitest';
import { getModelToken } from '@nestjs/mongoose';
import { Test, type TestingModule } from '@nestjs/testing';
import { VlrEvent } from '#src/events/schemas/event.schema.js';
import type { Model } from 'mongoose';
import { beforeEach, describe, expect, it } from 'vitest';

import { EventsService } from './events.service.js';

describe('EventsService', () => {
  let service: EventsService;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        providers: [
          EventsService,
          {
            provide: getModelToken(VlrEvent.name),
            useValue: createMock<Model<VlrEvent>>(),
          },
        ],
      }).compile();

    service = module.get<EventsService>(EventsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
