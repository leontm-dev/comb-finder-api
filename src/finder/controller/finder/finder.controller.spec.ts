import { createMock } from '@golevelup/ts-vitest';
import { Test, type TestingModule } from '@nestjs/testing';
import { FinderService } from '#src/finder/services/finder/finder.service.js';
import { beforeEach, describe, expect, it } from 'vitest';

import { FinderController } from './finder.controller.js';

describe('FinderController', () => {
  let controller: FinderController;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [FinderController],
        providers: [
          {
            provide: FinderService,
            useValue: createMock<FinderService>(),
          },
        ],
      }).compile();

    controller = module.get<FinderController>(
      FinderController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have findTrendingCombs function', () => {
    expect(controller.findTrendingCombs).toBeDefined();
  });

  it('should have findComb function', () => {
    expect(controller.findComb).toBeDefined();
  });
});
