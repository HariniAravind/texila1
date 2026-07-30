import { Page } from "@playwright/test"


export abstract class Wrapper {

    page: Page 

    constructor(Page: Page) {  
        this.page = Page
    }
}