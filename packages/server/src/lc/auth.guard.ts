import { CanActivate, ExecutionContext, Injectable, Inject } from "@nestjs/common";
import { LcService } from "./lc.service";

@Injectable() 
export class LoginGuard implements CanActivate { 
    @Inject(LcService)
    private readonly lcService: LcService;
    canActivate(context: ExecutionContext) { 
        const request = context.switchToHttp().getRequest(); 
        const authorization: string = request.headers.authorization; 
        return this.lcService.touch(authorization); 
    }
}