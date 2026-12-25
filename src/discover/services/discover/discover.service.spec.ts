import { Test, type TestingModule } from '@nestjs/testing';
import { DiscoverService } from './discover.service.js';
import { MapsService } from '#src/maps/services/maps/maps.service.js';
import { createMock } from '@golevelup/ts-vitest';
import { EventsService } from '#src/events/services/events/events.service.js';

describe('DiscoverService', () => {
  let service: DiscoverService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DiscoverService,
        { provide: MapsService, useValue: createMock<MapsService>() },
        { provide: EventsService, useValue: createMock<EventsService>() },
      ],
    }).compile();

    service = module.get<DiscoverService>(DiscoverService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
