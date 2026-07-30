import {test,expect} from '@playwright/test'
import {Wrapper} from '../utility/wrapperclass'
import credentials from "../Data/texiladata.json"
import {FakerData} from '../data/fakerdata'
import { PdfReport } from '../utility/pdfreport'
import fs from 'fs'
 export class texilalogin extends Wrapper{
    
   async login()
    {
    
         const storageStatePath = "./storageState/auth.json";
         if (fs.existsSync(storageStatePath)) 
            {
                await this.page.goto("https://hrmsdemo.tdesk.io")
                 PdfReport.log("Storage state already exists. Skipping login.");
                  return; 
                } 
                
                
                await this.page.goto("https://hrmsdemo.tdesk.io/login"); 
                await this.page .getByPlaceholder("Email | Username", { exact: true }) .fill(credentials[0].Username); 
                await this.page .getByPlaceholder("Password", { exact: true }) .fill(credentials[0].Password); 
                await this.page .getByRole("button", { name: "Log in" }) .click(); // Wait until login completes 
                await this.page.waitForLoadState("networkidle"); // Create storage state folder if it doesn't exist 
                fs.mkdirSync("./storageState", { recursive: true }); // Save authentication state 
                await this.page.context().storageState({ path: storageStatePath }); 
                PdfReport.log("Login successful. Storage state created."); 
            } }
    
