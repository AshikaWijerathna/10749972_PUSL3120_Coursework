/* 
import {Given,When,Then} from "@cucumber/cucumber";
import chai from "chai";
import allure from "@wdio/allure-reporter"
import reporter from "../../helper/reporter"
import logger from "../../helper/logger"

Given(/^A web page Regiter open$/, async function () {

    reporter.addStep(this.testid,"info","Open the web page")

    await browser.url("/registerpage")
    await browser.setTimeout({implicit: 20000, pageLoad: 10000})
    await browser.maximizeWindow()
    
    reporter.addStep(this.testid,"info","Opened the web page")
})
When(/^Enter$/, async function(){
    reporter.addStep(this.testid,"info","Enter")
    await browser.pause(7000)
    let jkj = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[1]/app-loginhelp/div/div/input')
    await jkj.setValue(process.env.NAME)
    await browser.pause(7000)
    let kbg = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[2]/app-loginhelp/div/div/input')
    await kbg.setValue(process.env.REGEMAIL)
    let  jbh = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[3]/app-loginhelp/div/div/input')
    await jbh.setValue(process.env.UPASSWORD)
    let fhiei = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[4]/app-loginhelp/div/div/input')
    await fhiei.setValue(process.env.ADDRESS)

    browser.debug()
    
   reporter.addStep(this.testid,"info","Successfull")
})
Then(/^Submit$/, async function(){
    reporter.addStep(this.testid,"info","Submit")
    await browser.pause(7000)

    let ele = await $('/html/body/app-root/app-loginpage/div/div/form/app-helpbtn/div/button')
    await ele.click()

   await browser.debug() 

    reporter.addStep(this.testid,"info","Successfull")

} ) */
