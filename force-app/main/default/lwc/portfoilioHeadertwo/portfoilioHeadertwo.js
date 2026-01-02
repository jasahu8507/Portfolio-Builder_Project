import {wire,track, api, LightningElement } from 'lwc';
import PortfolioResources from '@salesforce/resourceUrl/PortfolioResources';
import { getRecord,getFieldValue  } from 'lightning/uiRecordApi'
import FULLNAME from '@salesforce/schema/Profile__c.Full_Name__c';
import DESIGNATION from '@salesforce/schema/Profile__c.Designation__c';
import COMPANY_NAME from '@salesforce/schema/Profile__c.Company_Name__c';
import COMPANY_LOCATION from '@salesforce/schema/Profile__c.Company_Location__c';

export default class PortfoilioHeadertwo extends LightningElement {

        profilePic = `${PortfolioResources}/PortfolioResources/PASSPORT.png`;
        // profilePic = `${PortfolioResources}/PortfolioResources/coutOut.png`;
        // profilePic = `${PortfolioResources}/PortfolioResources/ProfilePIc2.png`;
        trailhead =`${PortfolioResources}/PortfolioResources/Social/Adobe Express - file.png`;
        linkedin =`${PortfolioResources}/PortfolioResources/Social/linkedin.svg`;
        github =`${PortfolioResources}/PortfolioResources/Social/github.svg`;
    
        @api trailheadUrl = 'https://www.salesforce.com/trailblazer/l9262lprxfaue5wzz4';
        @api linkedinUrl = 'https://www.linkedin.com/in/jayakumar-sahu';
        @api githubUrl = 'https://github.com/jasahu8507';

        openWhatsApp() 
        {
            const phone = '918805373145'; // Replace with your number
            const message = 'Hello, I want to connect!';
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
            console.log('lets connect on wp');
        }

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