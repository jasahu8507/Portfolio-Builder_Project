import { api,wire,LightningElement } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import TECHSKILLS from '@salesforce/schema/Profile__c.Technical_Skills__c';
import SOFTSKILLS from '@salesforce/schema/Profile__c.Soft_Skills__c';
import TOOLS from '@salesforce/schema/Profile__c.Software_Tools__c';

export default class ProfileSkills extends LightningElement {

    techskills=[];
    softskills=[];
    tools=[];
    @api recordId;
    @wire(getRecord,{recordId:'$recordId',fields:[TECHSKILLS,SOFTSKILLS,TOOLS]})
    skillHandler({data,error})
    {
        if(data)
        {
            console.log('skills data',data)
            this.formatData(data);
        }
        else if(error)
        {
            console.log('error',error);
        }
    }
    formatData(data)
    {
        const{Technical_Skills__c,Soft_Skills__c,Software_Tools__c}=data.fields;
        if(Technical_Skills__c.value !=null)
        {
            this.techskills=Technical_Skills__c?Technical_Skills__c.value.split(','):[];
        }
        if(Soft_Skills__c.value != null)
        {
            this.softskills=Soft_Skills__c?Soft_Skills__c.value.split(','):[];
        }
        if(Software_Tools__c.value !=null)
        {
            this.tools=Software_Tools__c?Software_Tools__c.value.split(','):[];
        }
    }    
}