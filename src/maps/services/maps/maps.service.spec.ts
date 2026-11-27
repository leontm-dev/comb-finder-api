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
});
