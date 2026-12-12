import { Module } from '@nestjs/common';
import { LcController } from './lc.controller';
import { LcService } from './lc.service'; 

@Module({
  imports: [],
  controllers: [LcController],
  providers: [LcService],
  exports: [LcService]
})
export class LcModule {}
