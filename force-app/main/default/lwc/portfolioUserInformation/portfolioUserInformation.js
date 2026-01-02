import { api,LightningElement } from 'lwc';

export default class PortfolioUserInformation extends LightningElement {

    @api recordId; 
    @api objectApiName;
    @api resumeurl;
    downloadResume()
    {
        window.open(this.resumeurl,"_blank");
        console.log('button clicked for resume');
        // https://github.com/jasahu8507/Jayakumar-Sahu-Resume.git
        // https://github.com/jasahu8507/Jayakumar-Sahu-Resume/raw/main/Jayakumar_Sahu_Resume3.pdf
    }
}