import { createMock } from '@golevelup/ts-vitest';
import { Test, type TestingModule } from '@nestjs/testing';
import { EventsService } from '#src/events/services/events/events.service.js';
import { beforeEach, describe, expect, it } from 'vitest';

import { MapsService } from '../maps/maps.service.js';
import { UpdaterService } from './updater.service.js';

describe('UpdaterService', () => {
  let service: UpdaterService;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        providers: [
          UpdaterService,
          {
            provide: EventsService,
            useValue: createMock<EventsService>(),
          },
          {
            provide: MapsService,
            useValue: createMock<MapsService>(),
          },
        ],
      }).compile();

    service = module.get<UpdaterService>(UpdaterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
