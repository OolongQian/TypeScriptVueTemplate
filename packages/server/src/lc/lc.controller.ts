import { Controller, Get, Inject, Post, Headers, UseGuards } from '@nestjs/common'
import { LcService } from './lc.service'; 
import { LoginGuard } from './auth.guard';
import { createTokenDecorator } from './utils';


@Controller('lc')
export class LcController {
  @Inject(LcService)
  private readonly lcService: LcService;

  @Get('health')
  getHealth() : string{ 
    return 'ok'; 
  }

  @Post('mockLogin')
  mockLogin() : string{ 
    const token = this.lcService.mockLogin(); 
    return token; 
  }

  @UseGuards(LoginGuard)
  @Post('logout')
  logout(@createTokenDecorator() token: string | undefined) : void { 
    this.lcService.logout(token); 
  }

  @Get('me')
  me(@createTokenDecorator() token: string | undefined): boolean { 
    return this.lcService.touch(token); 
  }
}
