/*
import {Given,When,Then} from "@cucumber/cucumber";
import chai from "chai";
import allure from "@wdio/allure-reporter"
import reporter from "../../helper/reporter"
import logger from "../../helper/logger"

Given(/^A web page Login open$/, async function () {

    reporter.addStep(this.testid,"info","Open the web page")

    await browser.url("/loginpage")
    await browser.setTimeout({implicit: 20000, pageLoad: 10000})
    await browser.maximizeWindow()
    
    reporter.addStep(this.testid,"info","Opened the web page")
})
When(/^Enter username and password$/, async function(){
    reporter.addStep(this.testid,"info","Enter username and password")
    await browser.pause(7000)
    let ele = await $('/html/body/app-root/app-loginpage/div/div/form/app-helpinput[1]/app-loginhelp/div/div/input')
    await ele.setValue(process.env.EMAIL)
    await browser.pause(7000)
    let ele1 = await $('/html/body/app-root/app-loginpage/div/div/form/app-helpinput[2]/app-loginhelp/div/div/input')
    await ele1.setValue(process.env.PASSWORD)

    browser.debug()
    
   reporter.addStep(this.testid,"info","Successfull")
})
Then(/^Submit$/, async function(){
    reporter.addStep(this.testid,"info","Submit")
    await browser.pause(7000)

    let ele2 = await $('/html/body/app-root/app-loginpage/div/div/form/app-helpbtn/div/button')
    await ele2.click()

   await browser.debug() 

    reporter.addStep(this.testid,"info","Successfull")

} ) */
