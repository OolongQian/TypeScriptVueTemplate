import { Injectable } from "@nestjs/common";

@Injectable()
export class LcService { 

    mockLogin() { 
        console.log('hello mock login'); 
    }
}