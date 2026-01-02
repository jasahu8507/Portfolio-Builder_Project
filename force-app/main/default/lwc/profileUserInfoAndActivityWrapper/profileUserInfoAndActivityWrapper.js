import { api,LightningElement } from 'lwc';

export default class ProfileUserInfoAndActivityWrapper extends LightningElement {
    @api recordId;
    // ='a05dL00000u51GEQAY';
    @api objectApiName;
    // ='Profile__c';

    @api rank;
    @api badges;                    
    @api points ;                       
    @api trails;  
    @api resumeurl;

    }