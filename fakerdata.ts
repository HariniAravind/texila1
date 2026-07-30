import { faker } from "@faker-js/faker";

export class FakerData {

    static getUsername(): string { 
        return faker.internet.username().toLowerCase(); 
    } 
    static getPassword(length: number = 10): string 
    { 
        return faker.internet.password({ length, memorable: false });
 }

}