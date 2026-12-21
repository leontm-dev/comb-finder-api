import { createMock } from '@golevelup/ts-vitest';
import { Test, type TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { EventsService } from '../events/events.service.js';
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
        ],
      }).compile();

    service = module.get<UpdaterService>(UpdaterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
