import {test,expect} from '@playwright/test'
import texilalogin from './logintexila'
import {Wrapper} from '../utility/wrapperclass'
export class homepage extends Wrapper{

   async hrProcess(){
    await this.page.waitForURL('https://hrmsdemo.tdesk.io/', { waitUntil: 'load' });
const hrProcessButton = this.page.locator('//h5[text()="HR Process"]')
await hrProcessButton.click({ timeout: 10000 });
    }
}
