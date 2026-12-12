import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common'
import { type Notice, noticeSchema } from 'shared'
import { LoginGuard } from '../lc/auth.guard'
import { NoticeService } from './notice.service'

@Controller('notices')
export class NoticeController {
  constructor(private readonly noticeService: NoticeService) {}

  @UseGuards(LoginGuard)
  @Get()
  getNotices(): Promise<Notice[]> {
    return this.noticeService.getNotices()
  }

  @UseGuards(LoginGuard)
  @Post()
  postNotice(@Body({ schema: noticeSchema }) notice: Notice): Promise<Notice> {
    return this.noticeService.postNotice(notice)
  }
}