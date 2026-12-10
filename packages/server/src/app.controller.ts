import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import type { HealthResponse, Notice } from 'shared';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth(): string {
    return 'ok';
  }

  @Get('typed-health')
  getTypedHealth(): HealthResponse {
    return { status: 'ok' };
  }

  @Get('notices')
  getNotices(): Notice[] {
    return this.appService.getNotices(); 
  }

  @Post('notices')
  postNotice(@Body() notice: Notice): void { 
    this.appService.postNotice(notice); 
  }

  
}
