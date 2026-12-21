import { Test, type TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { ProposalsController } from './proposals.controller.js';

describe('ProposalsController', () => {
  let controller: ProposalsController;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [ProposalsController],
      }).compile();

    controller = module.get<ProposalsController>(
      ProposalsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
