import {wire, api, LightningElement } from 'lwc';
import PortfolioResources from '@salesforce/resourceUrl/PortfolioResources';
import { getRecord,getFieldValue  } from 'lightning/uiRecordApi'
import FULLNAME from '@salesforce/schema/Profile__c.Full_Name__c';
import DESIGNATION from '@salesforce/schema/Profile__c.Designation__c';
import COMPANY_NAME from '@salesforce/schema/Profile__c.Company_Name__c';
import COMPANY_LOCATION from '@salesforce/schema/Profile__c.Company_Location__c';


export default class PortfolioHeader extends LightningElement {

    profilePic = `${PortfolioResources}/PortfolioResources/passport.jpg`;
    trailhead =`${PortfolioResources}/PortfolioResources/Social/Adobe Express - file.png`;
    linkedin =`${PortfolioResources}/PortfolioResources/Social/linkedin.svg`;
    github =`${PortfolioResources}/PortfolioResources/Social/github.svg`;

    @api trailheadUrl = 'https://www.salesforce.com/trailblazer/l9262lprxfaue5wzz4';
    @api linkedinUrl = 'https://www.linkedin.com/in/jayakumar-sahu';
    @api githubUrl = 'https://github.com/jasahu8507';

    @api recordId;
    @wire(getRecord, {recordId:'$recordId',fields:[FULLNAME,COMPANY_LOCATION, COMPANY_NAME,DESIGNATION]})
    profileData;

    
    get fullName()
    {
        return getFieldValue(this.profileData.data, FULLNAME);
    }
    get designation()
    {
        return getFieldValue(this.profileData.data, DESIGNATION);
    }
    get companyName()
    {
        return getFieldValue(this.profileData.data, COMPANY_NAME);
    }
    get companyLocation()
    {
        return getFieldValue(this.profileData.data, COMPANY_LOCATION);
    }
}