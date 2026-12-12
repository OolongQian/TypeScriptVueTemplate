import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export function readToken(authorization: string | undefined): string | undefined { 
    if (authorization === undefined) return undefined; 
    const prefix = 'Bearer '
    if (!authorization.startsWith(prefix)) return undefined; 
    return authorization.slice(prefix.length); 
}


export const createTokenDecorator = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest(); 
    return readToken(request.headers.authorization); 
} )
