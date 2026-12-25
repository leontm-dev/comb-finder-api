import { createMock } from '@golevelup/ts-vitest';
import { Test, type TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { FindService } from '../../services/find/find.service.js';

import { FindController } from './find.controller.js';

describe('FindController', () => {
  let controller: FindController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FindController],
      providers: [
        {
          provide: FindService,
          useValue: createMock<FindService>(),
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
