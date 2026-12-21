import { createMock } from '@golevelup/ts-vitest';
import { Test, type TestingModule } from '@nestjs/testing';
import { UpdaterService } from '#src/maps/services/updater/updater.service.js';
import { beforeEach, describe, expect, it } from 'vitest';

import { UpdaterController } from './updater.controller.js';

describe('UpdaterController', () => {
  let controller: UpdaterController;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [UpdaterController],
        providers: [
          {
            provide: UpdaterService,
            useValue: createMock<UpdaterService>(),
          },
        ],
      }).compile();

    controller = module.get<UpdaterController>(
      UpdaterController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have runCronJob function', () => {
    expect(controller.runCronJob).toBeDefined();
  });
});
