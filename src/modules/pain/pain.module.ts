import { Module } from '@nestjs/common';
import { PainController } from './pain.controller';
import { PainService } from './pain.service';

@Module({
  controllers: [PainController],
  providers: [PainService]
})
export class PainModule {}
