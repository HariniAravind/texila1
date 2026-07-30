import {test,expect} from '@playwright/test'
import { texilalogin } from '../pages/logintexila'
import { homepage } from '../pages/homepage'
import { candidatepage } from '../pages/candidatepage'
import { editCandidate } from '../pages/editcandidate'
import { viewCandidate } from '../pages/viewpage'
import { PdfReport } from '../utility/pdfreport'


test.use({storageState: 'storageState/auth.json'});

test.only("Texila add candidate", async ({page}) => {
const texObj = new texilalogin(page)
await texObj.login()
const homepageObj = new homepage(page)
await homepageObj.hrProcess()
const canObj=new candidatepage(page)
await canObj.missCandidateName()
})

test("Texila edit candidate", async ({page}) => {
const texObj = new texilalogin(page)
await texObj.login()
const homepageObj = new homepage(page)
await homepageObj.hrProcess()
const editObj = new editCandidate(page)
await editObj.editCandidate1()
})

test("Texila view candidate", async ({page}) => {
const texObj = new texilalogin(page)
await texObj.login()
const homepageObj = new homepage(page)
await homepageObj.hrProcess()
const viewObj = new viewCandidate(page)
await viewObj.viewCandidate()
})
test.afterAll(() => {
     PdfReport.endReport()
}
)
