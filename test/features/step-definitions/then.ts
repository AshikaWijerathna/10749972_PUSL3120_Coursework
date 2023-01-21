import {Then} from "@cucumber/cucumber";
import chai from "chai";
import logger from "../../helper/logger";

Then(/^contain$/,function(ProductNumber){
    console.log(`>>Test ID for web app start step ${this.testid}`);
    console.log(`>>The appid: ${this.appid}`);
    if(!ProductNumber) throw Error('Invalid product')

    let el = $$(`.foodname`)
    chai.expect(el.length).to.equal(parseInt(ProductNumber))

})
