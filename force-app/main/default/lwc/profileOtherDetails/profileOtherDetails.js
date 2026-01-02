import { wire,api,LightningElement } from 'lwc';
import PortfolioResources from '@salesforce/resourceUrl/PortfolioResources';
import { getRecord } from 'lightning/uiRecordApi';
import AWARDS from '@salesforce/schema/Profile__c.Awards__c';
import LANGUAGES from '@salesforce/schema/Profile__c.Languages__c';

export default class ProfileOtherDetails extends LightningElement {

    awards=[];
    languages=[];
    awardLogo=`${PortfolioResources}/PortfolioResources/trophy.jpg`;
    languageLogo=`${PortfolioResources}/PortfolioResources/language1.png`;
    
    @api recordId;
    @api On_the_Spot_Award;
    @api Feedback_Enabler_Award;
    @api Appreciation_Certificate;
    @api Service_and_Commitment_Award;

    @wire(getRecord,{recordId:'$recordId',fields:[AWARDS,LANGUAGES] })
    detailsHandler({data,error})
    {
        if(data)
        {
            console.log('Awards data',JSON.stringify(data));
            this.formateData(data);
        }
        else if(error)
        {
            console.log('Error',error);
        }
    }

    formateData(data)
    {
        const {Awards__c,Languages__c}= data.fields;
        //formate award data if the field data is available
        if(Awards__c.value != null)
        {
        this.awards= Awards__c?Awards__c.value.split(','):[];
        }
        // formtae language data if the field data is available
        if(Languages__c.value != null)
        {
        this.languages=Languages__c?Languages__c.value.split(','):[];
        }
    }
}

