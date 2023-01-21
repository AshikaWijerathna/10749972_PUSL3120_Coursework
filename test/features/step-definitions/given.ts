import {DataTable, Given} from "@cucumber/cucumber";
import chai from "chai";
import logger from "../../helper/logger"
import allure from "@wdio/allure-reporter"
import reporter from "../../helper/reporter";


Given(/^A web page open$/, async function () {
    reporter.addStep(this.testid,"info","Open the web page")
    
    console.log(`>>Test ID for given step ${this.testid}`);
    await browser.url("/login")
    await browser.setTimeout({implicit: 8000, pageLoad: 10000})
    await browser.maximizeWindow()

    let appid = "localhost1"
    this.appid = appid
    
    reporter.addStep(this.testid,"info","Opened the web page")
})