import { Injectable } from '@nestjs/common';
import type { Notice } from 'shared';

@Injectable()
export class AppService {
  notices: Notice[] = [
    { id: 1, title: 'Notice 1', content: 'Content 1', status: 'active', createdAt: new Date() },
    { id: 2, title: 'Notice 2', content: 'Content 2', status: 'inactive', createdAt: new Date() },
  ];

  getHello(): string {
    return 'Hello World!';
  }

  getNotices(): Notice[] { 
    return this.notices; 
  }

  postNotice(notice: Notice): void { 
    this.notices.push(notice); 
  }
}
