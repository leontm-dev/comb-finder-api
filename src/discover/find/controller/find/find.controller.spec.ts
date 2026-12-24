import { createMock } from '@golevelup/ts-vitest';
import { Test, type TestingModule } from '@nestjs/testing';
import { FinderService } from '#src/finder/services/finder/finder.service.js';
import { beforeEach, describe, expect, it } from 'vitest';

import { FindController } from './find.controller.js';

describe('FindController', () => {
  let controller: FindController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FindController],
      providers: [
        {
          provide: FinderService,
          useValue: createMock<FinderService>(),
        },
      ],
    }).compile();

    controller = module.get<FindController>(FindController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have findComb function', () => {
    expect(controller.findComp).toBeDefined();
  });
});
