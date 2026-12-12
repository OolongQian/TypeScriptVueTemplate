import { CanActivate, ExecutionContext, Injectable, Inject } from "@nestjs/common";
import { LcService } from "./lc.service";
import { readToken } from "./utils";

@Injectable() 
export class LoginGuard implements CanActivate { 
    @Inject(LcService)
    private readonly lcService: LcService;
    canActivate(context: ExecutionContext) { 
        const request = context.switchToHttp().getRequest(); 
        const authorization: string | undefined = request.headers.authorization; 
        const token: string | undefined = readToken(authorization)
        return this.lcService.touch(token); 
    }
}