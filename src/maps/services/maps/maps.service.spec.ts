import { createMock } from '@golevelup/ts-vitest';
import { getModelToken } from '@nestjs/mongoose';
import { Test, type TestingModule } from '@nestjs/testing';
import { VlrMap } from '#src/maps/schemas/map.schema.js';
import type { Model } from 'mongoose';
import { beforeEach, describe, expect, it } from 'vitest';

import { MapsService } from './maps.service.js';

describe('MapsService', () => {
  let service: MapsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MapsService,
        {
          provide: getModelToken(VlrMap.name),
          useValue: createMock<Model<VlrMap>>(),
        },
      ],
    }).compile();

    service = module.get<MapsService>(MapsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('finds teams by exact name regardless of case', async () => {
    const mapModel = service['mapModel'];

    await service.getManyByTeamName('Team.*Name');

    expect(mapModel.find).toHaveBeenCalledWith({
      team: /^Team\.\*Name$/i,
    });
  });

  it('escapes agent filters and keeps false and zero-valued filters', async () => {
    const mapModel = service['mapModel'];

    await service.getManyWithFilters({
      hasVod: false,
      patch: 0,
      patchBehavior: 'above',
      agents: ['Jett.*'],
    });

    expect(mapModel.find).toHaveBeenCalledWith({
      vodUrl: null,
      patch: { $gte: 0 },
      agents: { $all: ['jett.*'] },
    });
  });

  it('normalizes agent names before creating a map', async () => {
    const mapModel = service['mapModel'];

    await service.create({ agents: ['Jett', 'FADE'] });

    expect(mapModel.create).toHaveBeenCalledWith({ agents: ['jett', 'fade'] });
  });

  it('normalizes stored agent arrays with a guarded update pipeline', async () => {
    const mapModel = service['mapModel'];

    await service.normalizeAgents();

    expect(mapModel.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        agents: { $type: 'array' },
        $expr: expect.objectContaining({ $ne: expect.any(Array) }),
      }),
      expect.arrayContaining([
        expect.objectContaining({ $set: expect.any(Object) }),
      ]),
      { updatePipeline: true },
    );
  });
});
