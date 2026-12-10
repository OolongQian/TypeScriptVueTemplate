import { Controller, Get, Inject, Post } from '@nestjs/common'
import { LcService } from './lc.service'; 


@Controller('lc')
export class LcController {
  @Inject(LcService)
  private readonly lcService: LcService;

  @Get('health')
  getHealth() { 
    return 'ok'; 
  }

  @Post('mockLogin')
  mockLogin() { 
    return this.lcService.mockLogin(); 
  }
}
