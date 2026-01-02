import { api,LightningElement, wire } from 'lwc';
import { getRelatedListRecords } from 'lightning/uiRelatedListApi';

export default class ProfileWorkExperience extends LightningElement {
    workExperienceList=[];
    
    @api recordId;

    @wire(getRelatedListRecords, {parentRecordId:'$recordId',
        relatedListId:'Work_Experiences__r',
        fields:['Work_Experience__c.Company_Name__c',
            'Work_Experience__c.Description__c',
            'Work_Experience__c.Is_Current__c',
            'Work_Experience__c.Job_End_Date__c',
            'Work_Experience__c.Job_Start_Date__c',
            'Work_Experience__c.Role__c',
            'Work_Experience__c.Work_Location__c',
            'Work_Experience__c.Companys_Logo__c' ]
        })
    workExperienceHandler({data,error})
    {
        if(data)
        {
            console.log('workexp of user',JSON.stringify(data));
            this.formateData(data);
        }
        else if(error)
        {
            console.log('error',error);
        }
    }
    
    formateData(data)
    {
        this.workExperienceList= [...data.records].map(item=>{
            let id = item.id
            const{Company_Name__c,Description__c,Is_Current__c,Job_End_Date__c,Job_Start_Date__c,Role__c,Work_Location__c,Companys_Logo__c}=item.fields;
            let Role=this.getvalue(Role__c);
            let jobStartDate=this.getvalue(Job_Start_Date__c);
            let CompanyName=this.getvalue(Company_Name__c);
            let WorkLocation=this.getvalue(Work_Location__c);
            let Description=this.getvalue(Description__c);
            let jobEndDate=this.getvalue(Job_End_Date__c);
            let IsCurrent=this.getvalue(Is_Current__c);
            let logo=this.getvalue(Companys_Logo__c);
            return {id,Role,jobStartDate,jobEndDate,CompanyName,WorkLocation,Description,IsCurrent,logo};

        })
        
        console.log("work Experience", JSON.stringify(this.workExperienceList));
    }
    getvalue(data)
        {
            return data && (data.displayValue || data.value);
        }
            
}