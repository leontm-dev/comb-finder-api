import { Module } from '@nestjs/common';
import { ExploreService } from './services/explore/explore.service.js';
import { ExploreController } from './controller/explore/explore.controller.js';

@Module({
  providers: [ExploreService],
  controllers: [ExploreController],
})
export class ExploreModule {}
