import { Module } from '@nestjs/common';
import { FindModule } from './find/find.module.js';
import { ExploreModule } from './explore/explore.module.js';
import { DiscoverService } from './services/discover/discover.service.js';
import { DiscoverController } from './controller/discover/discover.controller.js';

@Module({
  imports: [FindModule, ExploreModule],
  providers: [DiscoverService],
  controllers: [DiscoverController],
  exports: [DiscoverService],
})
export class DiscoverModule {}
