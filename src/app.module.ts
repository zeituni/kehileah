import { Module } from '@nestjs/common';
import { ProfessionalsController } from './professionals.controller';
import { ProfessionalsService } from './professionals.service';
import { ActivitiesController } from './activities.controller';
import { ActivitiesService } from './activities.service';
import { MailService } from './mail.service';

@Module({
  controllers: [ProfessionalsController, ActivitiesController],
  providers: [ProfessionalsService, ActivitiesService, MailService],
})
export class AppModule {}

