import {test,expect} from '@playwright/test'
import {Wrapper} from '../utility/wrapperclass'
import credential1 from "../Data/candidatedata.json"
import { PdfReport } from '../utility/pdfreport'
 export class viewCandidate extends Wrapper{
    
   async viewCandidate()
    {
        await this.page.waitForLoadState('networkidle');
        const viewButton = await this.page.locator('//tr[contains(., "Harini")]//button[contains(@class, "fa-bars")]')
        await expect(viewButton).toBeVisible();
        await expect(viewButton).toBeEnabled();
        //await expect(viewButton).toBeVisible();
        await viewButton.click()
        await this.page.locator('//a[text()=" View"]').nth(1).click()
        const expectedName = credential1[0].CandidateName;
        await expect(this.page.locator("//label[text()='Candidate Name']/following::div[1]")).toHaveText(credential1[0].CandidateName);        
        const expectedMobile1 = credential1[0].Mobile1;
        await expect(this.page.locator(`//label[text()='Mobile 1']/following::div[1]`)).toHaveText(credential1[0].Mobile1);
        const expectedEmail = credential1[0].Email;
        await expect(this.page.locator(`//label[text()='Email']/following::div[1]`)).toHaveText(credential1[0].Email);
        const expectedCandidateStatus = credential1[0].CandidateStatus;
        await expect(this.page.locator(`//label[text()='Candidate Status']/following::div[1]`)).toHaveText(credential1[0].CandidateStatus);
        const expectedCandidateSource = credential1[0].CandidateSource;
        await expect(this.page.locator(`//label[text()='Candidate Source']/following::div[1]`)).toHaveText(credential1[0].CandidateSource);
        PdfReport.log(expectedName); 
        PdfReport.log(expectedMobile1);
        PdfReport.log(expectedEmail);
        PdfReport.log(expectedCandidateStatus);
        PdfReport.log(expectedCandidateSource);

    }
}