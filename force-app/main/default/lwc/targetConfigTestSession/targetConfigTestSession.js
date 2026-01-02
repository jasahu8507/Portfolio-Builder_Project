import { api, LightningElement } from 'lwc';

export default class TargetConfigTestSession extends LightningElement {
    @api recordId;
    @api objectApiName;
}