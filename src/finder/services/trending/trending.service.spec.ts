import { Test, type TestingModule } from '@nestjs/testing';
import { TrendingService } from './trending.service.js';
import { MapsService } from '#src/maps/services/maps/maps.service.js';
import { createMock } from '@golevelup/ts-vitest';
import { EventsService } from '#src/events/services/events/events.service.js';

describe('TrendingService', () => {
  let service: TrendingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TrendingService,
        { provide: MapsService, useValue: createMock<MapsService>() },
        { provide: EventsService, useValue: createMock<EventsService>() },
      ],
    }).compile();

    service = module.get<TrendingService>(TrendingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
