import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule } from '@nestjs/throttler';

import { EventsModule } from './events/events.module.js';
import { ExceptionsFilter } from './filters/exception/exception.filter.js';
import { ResponseInterceptor } from './interceptors/response/response.interceptor.js';
import { MapsModule } from './maps/maps.module.js';
import { ProposalsModule } from './proposals/proposals.module.js';
import { TeamsModule } from './teams/teams.module.js';
import { DiscoverModule } from './discover/discover.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      cache: true,
    }),
    ScheduleModule.forRoot(),
    MongooseModule.forRoot(process.env.DATABASE_URL!),
    EventsModule,
    ProposalsModule,
    MapsModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 30,
        },
      ],
    }),
    TeamsModule,
    DiscoverModule,
  ],
  controllers: [],
  providers: [
    { provide: APP_FILTER, useClass: ExceptionsFilter },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
  ],
})
export class AppModule {}
