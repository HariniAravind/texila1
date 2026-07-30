import {test,expect} from '@playwright/test'
import texilalogin from './logintexila'
import {Wrapper} from '../utility/wrapperclass'
import credential1 from '../data/candidatedata.json'
import path from 'path'
import { PdfReport } from '../utility/pdfreport'
export class candidatepage extends Wrapper{

async addCandidate(){
await this.page.locator('//i[@class="fas fa-plus text-secondry fa-lg  fa-lg"]').click()
await this.page.waitForLoadState('domcontentloaded')
const nameInput = this.page.locator("[id='form_element.candidate_name']").type(credential1[0].CandidateName);
await this.page.locator("//div[text()='Select Candidate Source']").click()
 const optionToSelect = credential1[0].CandidateSource
await this.page.locator(`//span[text()='${optionToSelect}']`).click()
await this.page.locator("[id='form_element.email']").fill(credential1[0].Email)
await this.page.locator("[id='form_element.mobile_1']").fill(credential1[0].Mobile1)
await this.page.locator("[id='form_element.experience_in_years']").fill(credential1[0].ExperienceinYears)
await this.page.locator("//div[text()='Prospect']").click()
const optionToSelect1 = credential1[0].CandidateStatus
await this.page.locator(`//span[text()='${optionToSelect1}']`).click()
await this.page.locator('//input[@id="form_element.current_organization"]').fill(credential1[0].CurrentOrganization)
 const uploadFile = this.page.locator('[class="custom-file-input"]')
uploadFile.setInputFiles(path.join(__dirname, '../data/Harini_Velumani_updated.pdf'))
await this.page.getByRole('button', { name: 'Submit' }).click()
const submit1 = this.page.locator("//span[text()='Submit']");
await submit1.waitFor({ state: 'visible', timeout: 10000 });
await submit1.click();
}


async missCandidateName(){
await this.page.locator('//i[@class="fas fa-plus text-secondry fa-lg  fa-lg"]').click()
await this.page.waitForLoadState('domcontentloaded')
await this.page.locator("//div[text()='Select Candidate Source']").click()
 const optionToSelect = credential1[0].CandidateSource
await this.page.locator(`//span[text()='${optionToSelect}']`).click()
await this.page.locator("[id='form_element.email']").fill(credential1[0].Email)
await this.page.locator("[id='form_element.mobile_1']").fill(credential1[0].Mobile1)
await this.page.locator("[id='form_element.experience_in_years']").fill(credential1[0].ExperienceinYears)
await this.page.locator("//div[text()='Prospect']").click()
const optionToSelect1 = credential1[0].CandidateStatus
await this.page.locator(`//span[text()='${optionToSelect1}']`).click()
await this.page.locator('//input[@id="form_element.current_organization"]').fill(credential1[0].CurrentOrganization)
 const uploadFile = this.page.locator('[class="custom-file-input"]')
uploadFile.setInputFiles(path.join(__dirname, '../data/Harini_Velumani_updated.pdf'))
await this.page.getByRole('button', { name: 'Submit' }).click()
const submit1 = this.page.locator("//span[text()='Submit']");
await submit1.waitFor({ state: 'visible', timeout: 10000 });
await submit1.click();
const nameErrorMessage = this.page.locator("//label[contains(text(), 'Candidate Name')]/following::span[contains(@class, 'validation_error')]");
await expect(nameErrorMessage).toBeVisible();
await expect(nameErrorMessage).toHaveText('Candidate Name field is required.');

}
}
