import 'reflect-metadata'
import {
  CanActivate,
  Controller,
  ExecutionContext,
  Get,
  Inject,
  Injectable,
  Module,
  SetMetadata,
  UseGuards,
} from '@nestjs/common'
import { Reflector, NestFactory } from '@nestjs/core'

const IS_PUBLIC = 'isPublic'
const Public = () => SetMetadata(IS_PUBLIC, true)

@Injectable()
class LoginGuard implements CanActivate {
  constructor(@Inject(Reflector) private reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ])
    if (isPublic) {
      console.log('守卫：这是公开接口，放行')
      return true
    }

    const request = context.switchToHttp().getRequest()
    const ok = request.headers.authorization === 'Bearer demo-token'
    console.log(ok ? '守卫：token 正确，放行' : '守卫：没有正确的 token，拒绝')
    return ok
  }
}

@Controller()
@UseGuards(LoginGuard)
class AppController {
  @Public()
  @Get('login')
  login() {
    return { message: '这里不需要 token' }
  }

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
