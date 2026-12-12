import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LcModule } from './lc/lc.module';
import { NoticeModule } from './notice/notice.module';


@Module({
  imports: [LcModule, NoticeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
