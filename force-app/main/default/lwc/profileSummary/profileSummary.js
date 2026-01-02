import { api,LightningElement } from 'lwc';

export default class ProfileSummary extends LightningElement {
    @api recordId;
    @api objectApiName;
}