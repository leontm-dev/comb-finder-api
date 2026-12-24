import type { VlrEvent } from '#src/events/schemas/event.schema.js';
import type { VlrMap } from '#src/maps/schemas/map.schema.js';
import type { CompResult } from '../find/types/result.types.js';

export type DiscoverableComp = Omit<Omit<CompResult, 'patches'>, 'entries'> & {
  entries: VlrMap[];
};

export type MapDiscoveryResult = {
  data: { patch: number; comps: DiscoverableComp[] }[];
  raw: VlrMap[];
  events: VlrEvent[];
};
