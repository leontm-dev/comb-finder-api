import type { VlrEvent } from '#src/events/schemas/event.schema.js';
import { EventsService } from '#src/events/services/events/events.service.js';
import type { VlrMap } from '#src/maps/schemas/map.schema.js';
import { MapsService } from '#src/maps/services/maps/maps.service.js';
import { Injectable } from '@nestjs/common';
import type {
  ResultEntry,
  FinderResult,
  ResultsByEvent,
  ResultsByMap,
  ResultsByTeam,
  ResultsByComp,
} from '../../types/result.types.js';

@Injectable()
export class FindService {
  constructor(
    private readonly eventsService: EventsService,
    private readonly mapsService: MapsService,
  ) {}

  async findCompResult(
    eventIds: string[],
    agents: string[],
    map?: string,
    winningState?: 'won' | 'lost',
    needsToHaveVod?: boolean,
    patch?: number,
    patchBehavior?: 'above' | 'on' | 'below',
  ): Promise<FinderResult> {
    const maps = await this.mapsService.getManyWithFilters({
      hasVod: needsToHaveVod,
      patch,
      patchBehavior,
      winningState,
      map,
      agents,
      eventIds: eventIds,
    });
    const enemyMaps = await this.mapsService.getManyByVlrIds(
      maps.map((map) => map.vlrId),
    );
    const events = await this.eventsService.getManyByVlrIds(
      maps.map((map) => map.eventId),
    );

    const resultEntries = this.buildResultEntries(maps, enemyMaps, events);

    const byTeam = this.sortResultEntriesByTeam(resultEntries);
    const byMap = this.sortResultEntriesByMap(resultEntries);
    const byEvent = this.sortResultEntriesByEvent(resultEntries);
    const byComp = this.sortResultEntriesByComp(resultEntries);

    return {
      byComp,
      byEvent,
      byMap,
      byTeam,
      numberOfResults: resultEntries.length,
    };
  }

  buildResultEntries(
    maps: VlrMap[],
    enemyMaps: VlrMap[],
    events: VlrEvent[],
  ): ResultEntry[] {
    return maps.map((map) => {
      const event = events.find((ev) => ev.vlrId === map.eventId);
      const enemyMap = enemyMaps.find(
        (eMap) => eMap.vlrId === map.vlrId && eMap.team !== map.team,
      );
      const resultEntry: ResultEntry = {
        agents: map.agents,
        enemy: enemyMap
          ? {
              iconUrl: enemyMap.teamLogoUrl,
              name: enemyMap.team,
              agents: enemyMap.agents,
            }
          : null,
        event: {
          iconUrl: event?.icon || null,
          title: event?.title || null,
          id: map.eventId,
        },
        map: map.name,
        patch: map.patch,
        team: {
          iconUrl: map.teamLogoUrl,
          name: map.team,
        },
        url: `https://vlr.gg/${map.vlrId}`,
        vod: map.vodUrl,
        won: map.won,
      };

      return resultEntry;
    });
  }

  private sortResultEntriesByEvent(
    resultEntries: ResultEntry[],
  ): ResultsByEvent {
    const results: ResultsByEvent = {};

    resultEntries.forEach(
      (entry) =>
        (results[entry.event.id] = [...(results[entry.event.id] || []), entry]),
    );

    return results;
  }

  private sortResultEntriesByMap(resultEntries: ResultEntry[]): ResultsByMap {
    const results: ResultsByMap = {};

    resultEntries.forEach(
      (entry) => (results[entry.map] = [...(results[entry.map] || []), entry]),
    );

    return results;
  }

  private sortResultEntriesByTeam(resultEntries: ResultEntry[]): ResultsByTeam {
    const results: ResultsByTeam = {};

    resultEntries.forEach(
      (entry) =>
        (results[entry.team.name] = [
          ...(results[entry.team.name] || []),
          entry,
        ]),
    );

    return results;
  }

  private sortResultEntriesByComp(resultEntries: ResultEntry[]): ResultsByComp {
    const results: ResultsByComp = {};

    resultEntries.forEach((entry) => {
      const resultsEntry = results[entry.agents.sort().join(',')] || {
        agents: entry.agents.sort(),
        entries: [],
        patches: [],
        teams: [],
        wins: [],
      };

      if (entry.won) resultsEntry.wins++;
      resultsEntry.entries.push(entry);
      if (entry.patch && !resultsEntry.patches.includes(entry.patch))
        resultsEntry.patches.push(entry.patch);
      if (!resultsEntry.teams.find((team) => team.name === entry.team.name))
        resultsEntry.teams.push(entry.team);

      results[entry.agents.sort().join(',')] = resultsEntry;
    });

    return results;
  }
}
