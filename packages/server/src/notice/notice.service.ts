import { Injectable } from '@nestjs/common'
import type { Notice } from 'shared'
import { PrismaService } from '../prisma.service'

@Injectable()
export class NoticeService {
  constructor(private readonly prisma: PrismaService) {}

  getNotices(): Promise<Notice[]> {
    return this.prisma.notice.findMany()
  }

  postNotice(notice: Notice): Promise<Notice> {
    return this.prisma.notice.create({
      data: { title: notice.title, content: notice.content },
    })
  }
}