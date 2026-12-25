import { DiscoverService } from '#src/discover/services/discover/discover.service.js';
import { Controller, Get, Query } from '@nestjs/common';

@Controller('discover')
export class DiscoverController {
  constructor(private readonly discoverService: DiscoverService) {}

  @Get('by-map')
  async discoverByMap(@Query('map') map: string) {
    return await this.discoverService.discoverForMap(map);
  }
}
