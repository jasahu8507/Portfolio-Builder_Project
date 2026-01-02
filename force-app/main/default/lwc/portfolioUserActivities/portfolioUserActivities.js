import { api, LightningElement } from 'lwc';
import PortfolioResources from '@salesforce/resourceUrl/PortfolioResources';

export default class PortfolioUserActivities extends LightningElement {
    @api trails; 
    @api badges;
    @api points; 
    @api rank;
    trailheadrankimg;

    renderedCallback()
    {
        if(this.rank&&!this.trailheadrankimg)
        {
            let url = `${PortfolioResources}/PortfolioResources/Ranks/${this.rank}.png`;
            this.trailheadrankimg = url;
        }
    }
}