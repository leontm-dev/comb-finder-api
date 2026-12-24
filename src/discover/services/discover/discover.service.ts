import type {
  DiscoverableComp,
  MapDiscoveryResult,
} from '#src/discover/types/discovery.types.js';
import { EventsService } from '#src/events/services/events/events.service.js';
import { MapsService } from '#src/maps/services/maps/maps.service.js';
import type { TMaps } from '#src/types/maps.types.js';
import { Injectable } from '@nestjs/common';

@Injectable()
export class DiscoverService {
  constructor(
    private readonly mapsService: MapsService,
    private readonly eventsService: EventsService,
  ) {}

  async discoverForMap(map: string): Promise<MapDiscoveryResult> {
    const maps = (await this.mapsService.getManyByMap(map as TMaps)).filter(
      (m) => !!m.patch,
    );
    const events = await this.eventsService.getManyByVlrIds(
      maps.map((m) => m.eventId),
    );

    const patchRegistry: Map<number, DiscoverableComp[]> = new Map();

    maps.forEach((map) => {
      const patchEntry = patchRegistry.get(map.patch!) || [];

      const existingComp = patchEntry.find(
        (c) => c.agents.sort().join(',') === map.agents.sort().join(','),
      );
      if (!existingComp) {
        patchEntry.push({
          agents: map.agents.sort(),
          entries: [map],
          teams: [{ iconUrl: map.teamLogoUrl, name: map.name }],
          wins: map.won ? 1 : 0,
        });
      } else {
        patchEntry.splice(patchEntry.indexOf(existingComp));
        existingComp.entries.push(map);
        if (map.won) existingComp.wins++;
        if (!existingComp.teams.find((t) => t.name === map.team))
          existingComp.teams.push({ iconUrl: map.teamLogoUrl, name: map.team });

        patchEntry.push(existingComp);
      }
      patchRegistry.set(map.patch!, patchEntry);
    });

    return {
      data: Array.from(patchRegistry.entries()).map((e) => ({
        patch: e[0],
        comps: e[1],
      })),
      raw: maps,
      events,
    };
  }
}
