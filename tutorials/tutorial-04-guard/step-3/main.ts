import 'reflect-metadata'
import { CanActivate, Controller, Get, Injectable, Module, UseGuards } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'

@Injectable()
class DenyGuard implements CanActivate {
  canActivate() {
    console.log('守卫：拒绝')
    return false
  }
}

@Controller()
class AppController {
  @UseGuards(DenyGuard)
  @Get('hello')
  hello() {
    console.log('方法：处理 /hello')
    return { message: '你好' }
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
