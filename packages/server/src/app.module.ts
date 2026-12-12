import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LcModule } from './lc/lc.module';
import { PrismaService } from './prisma.service';


@Module({
  imports: [LcModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
