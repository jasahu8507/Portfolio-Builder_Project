import { LightningElement } from 'lwc';
// import PortfolioResources zip file from Static resources
import PortfolioResources from '@salesforce/resourceUrl/PortfolioResources';

export default class ProfileProjects extends LightningElement {

    // Assign all the projects images to properties

    BodyFatPercentage = `${PortfolioResources}/PortfolioResources/Projects/BodyFatCalculator.png`;
    HotelReservationApplication= `${PortfolioResources}/PortfolioResources/Projects/hotelreservationapplication.png`;
    SearchRecipees= `${PortfolioResources}/PortfolioResources/Projects/Recipefinder.png`;
    PortfolioBuilder= `${PortfolioResources}/PortfolioResources/Projects/PortfolioBuilder.png`;
    
    // provide project name image and links
    projects=[
        {
            "name":"Body Fat Percentage Calculator",
            "image":this.BodyFatPercentage,
            "link":"https://premiumlearningpvtltd6-dev-ed.develop.my.site.com/bodyfatpercentagecalculator"
        },
        {
            "name":"Hotel Reservation Application",
            "image":this.HotelReservationApplication,
            "link":"https://pls3-dev-ed.develop.lightning.force.com/lightning/n/Hotel_Reservation_Application"
        },
        {
            "name":"Search Recipes Application",
            "image":this.SearchRecipees,
            "link":"https://pls3-dev-ed.develop.my.site.com/searchrecipeesP3"
        },
        {
            "name":"Portfolio Builder",
            "image":this.PortfolioBuilder,
            "link":"https://pls3-dev-ed.develop.my.site.com/JayakumarSahu/portfolio-builder"
        }
    ];
}