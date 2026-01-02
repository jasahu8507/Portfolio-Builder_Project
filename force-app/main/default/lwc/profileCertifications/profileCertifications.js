import { api,LightningElement, wire } from 'lwc';
import PortfolioResources from '@salesforce/resourceUrl/PortfolioResources';
import SalesforceCertification from '@salesforce/schema/Profile__c.Salesforce_Certification__c';
import 	OtherCertification from '@salesforce/schema/Profile__c.Other_Certification__c';
import { getRecord } from 'lightning/uiRecordApi';

export default class ProfileCertifications extends LightningElement {

    sfCertList=[];
    cert;
    otherCertList=[];
    othercert;

    salesforceCertLogo= `${PortfolioResources}/PortfolioResources/Salesforce-Certification-Image.png`;
    otherCertLogo=`${PortfolioResources}/PortfolioResources/other_cert.jpg`;

    @api recordId;
    @wire(getRecord, {recordId:'$recordId',fields:[SalesforceCertification,	OtherCertification ]})
    certshandler({data,error})
    {
        if(data)
        {
            console.log('cert data',data)
            this.formatData(data);
        }
        else if(error)
        {
            console.log('error',error)
        }    
    }

    formatData(data) {
        //  Extract fields from data.fields
        const { Salesforce_Certification__c, Other_Certification__c } = data.fields;

        //  Handle Salesforce Certifications
        if(Salesforce_Certification__c.value !=null)
        {
        this.sfCertList = Salesforce_Certification__c ? Salesforce_Certification__c.value.split(';').map(item => {
                return `${item}`;
            }):[];
        }
        // Handle Other Certifications
        if(Other_Certification__c.value !=null)
        {
        this.otherCertList = Other_Certification__c  ? Other_Certification__c.value.split(','):[];
        }
    }
    
}
