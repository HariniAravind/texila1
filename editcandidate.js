import {test,expect} from '@playwright/test'
import {Wrapper} from '../utility/wrapperclass'
import credential1 from "../Data/candidatedata.json"
 export class editCandidate extends Wrapper{
    
   async editCandidate1()
    {
        await this.page.waitForLoadState('networkidle');
        const editButton = await this.page.locator("(//td[normalize-space()='Harini']/ancestor::tr//button)[1]")
        //await editButton.highlight()
        //await this.page.pause()
        await expect(editButton).toBeVisible();
        await expect(editButton).toBeEnabled();
        //console.log(await editButton.count());
        //await editButton.evaluate(el => console.log(el.outerHTML));
        await editButton.click()//({force:true});
        await this.page.locator('//a[normalize-space()="Edit Candidate"]').nth(1).click()
        await this.page.locator("//button[@title='Select Candidate Stage']").click()
        const optionToSelect = credential1[0].CandidateStage
        console.log(optionToSelect)
        await this.page.locator(`//span[normalize-space()='${optionToSelect}']`).click()
        await this.page.locator("//div[normalize-space()='Select Country']").first().click()
        const optionToSelect1 = credential1[0].Country
        await this.page.locator(`//span[text()='${optionToSelect1}']`).click() 
        await this.page.locator("//span[text()='Submit']").first().click()
            
    }
}