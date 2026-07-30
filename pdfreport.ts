import PDFDocument from "pdfkit";
import fs from "fs";

export class PdfReport {

    private static doc = new PDFDocument();
    private static initialized = false;

    static startReport() {
        if (!this.initialized) {

           const now = new Date(); 
           const fileName = `./Reports/ExecutionReport_${ now.getFullYear() }_${ String(now.getMonth() + 1).padStart(2, "0") }_${ String(now.getDate()).padStart(2, "0") }_${ String(now.getHours()).padStart(2, "0") }_${ String(now.getMinutes()).padStart(2, "0") }_${ String(now.getSeconds()).padStart(2, "0") }.pdf`; 
           this.doc.pipe(fs.createWriteStream(fileName));
            this.doc.fontSize(18).text("Playwright Execution Report", {
                align: "center"
            });
            this.doc.moveDown();
            this.initialized = true;
        }
    }

    static log(message: string) {
        this.startReport();
        this.doc.fontSize(12).text(message);
        //this.endReport();
    }

    static endReport() {
        this.doc.end();
    }
}