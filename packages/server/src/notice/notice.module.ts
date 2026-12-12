import { Module } from '@nestjs/common'
import { LcModule } from '../lc/lc.module'
import { PrismaService } from '../prisma.service'
import { NoticeController } from './notice.controller'
import { NoticeService } from './notice.service'

@Module({
  imports: [LcModule],
  controllers: [NoticeController],
  providers: [NoticeService, PrismaService],
})
export class NoticeModule {}