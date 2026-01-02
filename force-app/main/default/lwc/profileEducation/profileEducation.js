import { wire,api, LightningElement } from 'lwc';
import { getRelatedListRecords } from 'lightning/uiRelatedListApi';
const columns = [
                    { label: 'Education', fieldName: 'Education' },
                    { label: 'Institute Name', fieldName: 'InstituteName' },
                    { label: 'Passing Year', fieldName: 'PassingYear' }
                ];  

export default class ProfileEducation extends LightningElement {
    tabledata = [];
    columns = columns;
    @api recordId;

    @wire(getRelatedListRecords,{parentRecordId:'$recordId',relatedListId:'Educations__r',fields:['Education__c.Title__c','Education__c.Institution_Name__c','Education__c.Passing_year__c'],
            sortBy:['Education__c.Passing_year__c'],})
    educationHandler({data,error})  
    {
        if(data)
        {
            // console.log('data received ' ,JSON.stringify(data))
            this.formateData(data);
        }
        else if(error)
        {
            console.log('Erroe in data fetching',error)
        }
    }   
    formateData(data)
    {
        this.tabledata= [...data.records].reverse().map(item=>{
            let Id=item.id
            const{Title__c,Institution_Name__c,Passing_year__c}=item.fields
            let Education=Title__c.value
            let InstituteName=Institution_Name__c.value
            let PassingYear=Passing_year__c.value
            return{
                Id,Education,InstituteName,PassingYear
            }
        })
        // console.log('datatable ',JSON.stringify(this.tabledata));
    }
}
