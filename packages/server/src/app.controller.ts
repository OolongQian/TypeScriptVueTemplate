import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { LoginGuard } from './lc/auth.guard';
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

  @UseGuards(LoginGuard)
  @Get('notices') 
  getNotices(): Notice[] {
    return this.appService.getNotices(); 
  }

  @UseGuards(LoginGuard)
  @Post('notices')
  postNotice(@Body() notice: Notice): void { 
    this.appService.postNotice(notice); 
  }

  
}
