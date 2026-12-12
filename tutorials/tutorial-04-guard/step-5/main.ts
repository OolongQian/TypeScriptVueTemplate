import 'reflect-metadata'
import {
  CanActivate,
  Controller,
  ExecutionContext,
  Get,
  Injectable,
  Module,
  UseGuards,
} from '@nestjs/common'
import { NestFactory } from '@nestjs/core'

@Injectable()
class LoginGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest()
    return request.headers.authorization === 'Bearer demo-token'
  }
}

@Controller()
class AppController {
  @Get('hello')
  hello() {
    return { message: '你好' }
  }

  @UseGuards(LoginGuard)
  @Get('profile')
  profile() {
    return { name: '测试账号' }
  }
}

@Module({ controllers: [AppController] })
class AppModule {}

const app = await NestFactory.create(AppModule)
try {
  await app.listen(3020, '127.0.0.1')
} catch (error) {
  if (error && typeof error === 'object' && 'code' in error && error.code === 'EADDRINUSE') {
    console.error('3020 端口已被占用。先关掉上一步的服务，再启动这一步。')
    process.exit(1)
  }
  throw error
}
console.log('http://127.0.0.1:3020')
