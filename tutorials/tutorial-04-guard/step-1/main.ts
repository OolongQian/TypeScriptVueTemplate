import 'reflect-metadata'
import { Controller, Get, Module } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'

@Controller()
class AppController {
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
