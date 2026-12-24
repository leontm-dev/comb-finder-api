import { VlrMap } from '#src/maps/schemas/map.schema.js';
import type { TMaps } from '#src/types/maps.types.js';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { QueryFilter, Model } from 'mongoose';

type Filters = {
  winningState?: 'won' | 'lost';
  patch?: number;
  patchBehavior?: 'above' | 'below' | 'on';
  hasVod?: boolean;
  eventIds?: string[];
  agents?: string[];
  map?: string;
};

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizeMapAgents = (map: Partial<VlrMap>): Partial<VlrMap> =>
  map.agents
    ? { ...map, agents: map.agents.map((agent) => agent.toLowerCase()) }
    : map;

@Injectable()
export class MapsService {
  constructor(
    @InjectModel(VlrMap.name)
    private readonly mapModel: Model<VlrMap>,
  ) {}

  async getAll() {
    return await this.mapModel.find().exec();
  }

  async getManyByMap(map: TMaps) {
    return await this.mapModel.find({ name: map }).exec();
  }

  async getManyByEventIds(eventIds: string[]) {
    return await this.mapModel.find({ eventId: { $in: eventIds } }).exec();
  }

  async getManyByTeamName(teamName: string) {
    const escapedTeamName = escapeRegex(teamName);
    return await this.mapModel
      .find({
        team: new RegExp(`^${escapedTeamName}$`, 'i'),
      })
      .exec();
  }

  async getManyWithPatchRange(patch: number, patchRange: number = 0.02) {
    const maxPatchBoundary = 11; // after x.11 it goes to x+1.0
    const minPatch: number = patch - patchRange;
    let maxPatch: number = patch + patchRange;

    if (maxPatch - Math.floor(maxPatch) > maxPatchBoundary / 100) {
      maxPatch = maxPatch - maxPatchBoundary / 100 + 1;
    }
    return await this.mapModel.find({
      patch: {
        $gte: minPatch,
        $lte: maxPatch,
      },
    });
  }

  async getManyWithPatchBoundaries(lowestPatch: number, highestPatch: number) {
    return await this.mapModel
      .find({
        patch: { $gte: lowestPatch, $lte: highestPatch },
      })
      .exec();
  }

  async getManyByVlrIds(vlrIds: string[]) {
    return await this.mapModel.find({ vlrId: { $in: vlrIds } }).exec();
  }

  async getManyWithFilters(
    filters: Filters = {
      patch: undefined,
      patchBehavior: undefined,
      winningState: undefined,
      hasVod: undefined,
    },
  ) {
    const queryObj: QueryFilter<VlrMap> = {};
    if (filters.winningState) queryObj.won = filters.winningState === 'won';

    if (filters.hasVod !== undefined) {
      queryObj.vodUrl = filters.hasVod ? { $ne: null } : null;
    }

    if (filters.patch !== undefined && filters.patchBehavior) {
      switch (filters.patchBehavior) {
        case 'above':
          queryObj.patch = { $gte: filters.patch };
          break;
        case 'below':
          queryObj.patch = { $lte: filters.patch };
          break;
        case 'on':
          queryObj.patch = filters.patch;
          break;
      }
    }

    if (filters.eventIds && filters.eventIds.length > 0) {
      queryObj.eventId = { $in: filters.eventIds };
    }

    if (filters.agents) {
      queryObj.agents = {
        $all: filters.agents.map((agent) => agent.toLowerCase()),
      };
    }

    if (filters.map) {
      queryObj.name = filters.map.toString().toLowerCase() as TMaps;
    }

    return await this.mapModel.find(queryObj).lean().exec();
  }

  async normalizeAgents() {
    const normalizedAgents = {
      $map: {
        input: '$agents',
        as: 'agent',
        in: {
          $cond: [
            { $eq: [{ $type: '$$agent' }, 'string'] },
            { $toLower: '$$agent' },
            '$$agent',
          ],
        },
      },
    };

    const result = await this.mapModel
      .updateMany(
        {
          agents: { $type: 'array' },
          $expr: { $ne: ['$agents', normalizedAgents] },
        },
        [{ $set: { agents: normalizedAgents } }],
        { updatePipeline: true },
      )
      .exec();

    return {
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
    };
  }

  async create(map: Partial<VlrMap>) {
    return await this.mapModel.create(normalizeMapAgents(map));
  }

  async createBulk(maps: Partial<VlrMap>[]) {
    const normalizedMaps = maps.map(normalizeMapAgents);
    const customIds = normalizedMaps
      .map((map) => map.customId)
      .filter((map) => !!map) as string[];
    const checkedMaps = await this.mapModel.find({
      customId: { $in: customIds },
    });
    const newMaps = normalizedMaps.filter(
      (map) => !checkedMaps.find((cm) => cm.customId === map.customId),
    );
    if (newMaps.length === 0) return [];
    return await this.mapModel.insertMany(newMaps, {
      throwOnValidationError: false,
    });
  }
}
