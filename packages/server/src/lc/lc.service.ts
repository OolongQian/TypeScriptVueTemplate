import { Injectable } from "@nestjs/common";
import { assert } from "node:console";
import { randomBytes } from 'node:crypto';

export const newSessionId = () => randomBytes(32).toString('base64url');
const expiration = 1
export const ttlMs = () => expiration * 60_000;


@Injectable()
export class LcService { 
    secrete_tokens: Map<string, number> = new Map<string, number>(); 

    mockLogin(): string { 
        const session_id = newSessionId(); 
        const now = Date.now(); 
        this.secrete_tokens.set(session_id, now + ttlMs()); 
        return session_id; 
    }

    logout(token: string | undefined): void {
        if (token === undefined) return; 
        this.secrete_tokens.delete(token); 
    }

    touch(token: string | undefined): boolean { 
        if (token === undefined) return false; 
        const time_limit : number | undefined = this.secrete_tokens.get(token); 
        if (time_limit === undefined) 
            return false; 
        if (Date.now() >= time_limit)  
            return false; 
        const new_time_limit = Date.now() + ttlMs(); 
        this.secrete_tokens.set(token, new_time_limit); 
        return true; 
    }
}