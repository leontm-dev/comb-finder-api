import type { VlrEvent } from '#src/events/schemas/event.schema.js';
import type { VlrMap } from '#src/maps/schemas/map.schema.js';

export type VlrTeam = {
  name: string;
  logoUrl: string;
};

export interface TeamResponse {
  team: VlrTeam;
  maps: VlrMap & { opponents: VlrTeam }[];
  events: VlrEvent[];
}
