import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EventsModule } from '#src/events/events.module.js';

import { ProposalsController } from './controller/proposals/proposals.controller.js';
import {
  EventProposal,
  EventProposalSchema,
} from './schemas/proposal.schema.js';
import { ProposalsService } from './services/proposals/proposals.service.js';

@Module({
  imports: [
    EventsModule,
    MongooseModule.forFeature([
      {
        name: EventProposal.name,
        schema: EventProposalSchema,
      },
    ]),
  ],
  providers: [ProposalsService],
  controllers: [ProposalsController],
})
export class ProposalsModule {}
