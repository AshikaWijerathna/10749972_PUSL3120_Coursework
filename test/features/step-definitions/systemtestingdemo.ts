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

When(/^Submit$/, async function(){
    reporter.addStep(this.testid,"info","Submit")
    await browser.pause(7000)

    let ele = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpbtn/div/button')
    await ele.click()

   await browser.debug() 

    reporter.addStep(this.testid,"info","Successfull")

} )
When(/^Scroll down$/, async function(){
    reporter.addStep(this.testid,"info","Submit")
    await browser.pause(7000)

    await $('/html/body/app-root/app-home/ul/li[11]/a/img').scrollIntoView(true)

    await browser.pause(7000)
    let scrollele = await $('/html/body/app-root/app-home/ul/li[11]/a/img')
    await scrollele.click()

   await browser.debug() 

    reporter.addStep(this.testid,"info","Successfull")

} )

Then(/^Navigate to the pages$/, async function(){
    reporter.addStep(this.testid,"info","Submit")
    await browser.pause(7000)

    let foodele = await $('/html/body/app-root/app-foodpage/div/div/div[7]/button')
    await foodele.click()

    await browser.pause(7000)

    let checkoutele = await $('/html/body/app-root/app-cart-page/div/div/a')
    await checkoutele.click()

    await browser.pause(7000)

    let currentlocationele = await $('/html/body/app-root/app-checkout/div/div/div[1]/map/div/button')
    await currentlocationele.click()

    await browser.pause(7000)

    let payamountele = await $('/html/body/app-root/app-checkout/div/div/div[2]/div/button')
    await payamountele.click()

    await browser.pause(7000)

    let transactionele = await $('//*[@id="buttons-container"]/div/div[1]/div/div[1]/img')
    await transactionele.click()

    await browser.pause(7000)

    let loginele = await $('//*[@id="email"]')
    await loginele.setValue('sb-g9uzz19995051@personal.example.com')

    await browser.pause(7000)

    let loginpele = await $('//*[@id="password"]')
    await loginpele.setValue('xx+5,N)>')

    await browser.pause(7000)

    let payele = await $('//*[@id="btnLogin"]')
    await payele.click()

    await browser.pause(7000)

    let proceedele = await $('//*[@id="payment-submit-btn"]')
    await proceedele.click()

    await browser.debug() 

    reporter.addStep(this.testid,"info","Successfull")

} )
