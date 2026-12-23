import { Injectable } from '@nestjs/common';
import type { EventsService } from '#src/events/services/events/events.service.js';
import type { MapsService } from '#src/maps/services/maps/maps.service.js';

@Injectable()
export class TrendingService {
  constructor(
    private readonly mapsService: MapsService,
    private readonly eventsService: EventsService,
  ) {}

  async findMapsMatchingFilters(patch?: number, patchRange?: number) {
    if (!patch) {
      const version = (
        await fetch('https://valorant-api.com/v1/version').then((res) =>
          res.json(),
        )
      ).data.version as string;

      patch = parseFloat(`${version.split('.')[0]}.${version.split('.')[1]}`);
    }

    const maps = await this.mapsService.getManyWithPatchRange(
      patch,
      patchRange,
    );

    return maps;
  }
}
