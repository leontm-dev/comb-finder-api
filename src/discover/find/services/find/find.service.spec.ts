import { createMock } from '@golevelup/ts-vitest';
import { Test, type TestingModule } from '@nestjs/testing';
import { EventsService } from '#src/events/services/events/events.service.js';
import { MapsService } from '#src/maps/services/maps/maps.service.js';
import { beforeEach, describe, expect, it } from 'vitest';

import { FindService } from './find.service.js';

describe('FindService', () => {
  let service: FindService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindService,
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

    service = module.get<FindService>(FindService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
