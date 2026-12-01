import type { VlrEvent } from 'src/events/schemas/event.schema';
import type { VlrMap } from 'src/maps/schemas/map.schema';

export type VlrTeam = {
  name: string;
  logoUrl: string;
};

export interface TeamResponse {
  team: VlrTeam;
  maps: VlrMap & { opponents: VlrTeam }[];
  events: VlrEvent[];
}
