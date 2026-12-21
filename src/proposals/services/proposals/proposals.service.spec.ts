import { createMock } from '@golevelup/ts-vitest';
import { getModelToken } from '@nestjs/mongoose';
import { Test, type TestingModule } from '@nestjs/testing';
import { EventsService } from '#src/events/services/events/events.service.js';
import { EventProposal } from '#src/proposals/schemas/proposal.schema.js';
import type { Model } from 'mongoose';
import { beforeEach, describe, expect, it } from 'vitest';

import { ProposalsService } from './proposals.service.js';

describe('ProposalsService', () => {
  let service: ProposalsService;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        providers: [
          ProposalsService,
          {
            provide: EventsService,
            useValue: createMock<EventsService>(),
          },
          {
            provide: getModelToken(EventProposal.name),
            useValue: createMock<Model<EventProposal>>(),
          },
        ],
      }).compile();

    service = module.get<ProposalsService>(
      ProposalsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
