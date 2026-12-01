import { Injectable } from '@nestjs/common';
import { EventsService } from 'src/events/services/events/events.service';
import { MapsService } from 'src/maps/services/maps/maps.service';
import type { VlrTeam } from 'src/teams/types/teams.types';

@Injectable()
export class TeamsService {
  constructor(
    private readonly mapsService: MapsService,
    private readonly eventsService: EventsService,
  ) {}

  async findAll(): Promise<VlrTeam[]> {
    const maps = await this.mapsService.getAll();

    const teams: Map<string, VlrTeam> = new Map();

    for (const map of maps) {
      teams.set(map.team, {
        name: map.team,
        logoUrl: map.teamLogoUrl,
      });
    }

    return Array.from(teams.values());
  }

  async findTeamData(teamName: string) {
    const maps = await this.mapsService.getMany;
  }
}
