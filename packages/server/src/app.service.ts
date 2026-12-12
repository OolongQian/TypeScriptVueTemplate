import { Injectable } from '@nestjs/common';
import type { Notice } from 'shared';
import { PrismaService } from './prisma.service';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
