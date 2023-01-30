/*
import {Given, When, Then} from "@cucumber/cucumber";
import chai from "chai"
import logger from "../../helper/logger"

/** 
 * Web Interaction
 */
/*
Given(/^A web page is opened$/, async function () {
    logger.info(`${this.testid}`);
    await browser.url("")
    await browser.setTimeout({implicit: 20000, pageLoad: 10000})
    await browser.maximizeWindow()
})
*/

/*
Given(/^A web page is opened$/, async function () {
    await browser.url("/loginpage")
    await browser.setTimeout({implicit: 20000, pageLoad: 10000})
    await browser.maximizeWindow()
})

When(/^Perform web interactions$/, async function(){
    /**
     * Input box
     * Actions: 
     * type to the input box
     * clear the field and type nor just addvalues
     * click and type
     * slow typing
     */
    /** 
    let ele = await $('/html/body/app-root/app-loginpage/div/div/form/app-helpinput[1]/app-loginhelp/div/div/input')
    await ele.setValue("mveifvmrk@gmail.com")
    let ele1 = await $('/html/body/app-root/app-loginpage/div/div/form/app-helpinput[2]/app-loginhelp/div/div/input')
    await ele1.setValue("enteremail")

   await browser.debug() 
})
*/

/*
Given(/^A web page is opened$/, async function () {
    await browser.url("/registerpage")
    await browser.setTimeout({implicit: 20000, pageLoad: 10000})
    await browser.maximizeWindow()
})

When(/^Perform web interactions$/, async function(){
    /**
     * Input box
     * Actions: 
     * type to the input box
     * clear the field and type nor just addvalues
     * click and type
     * slow typing
     */
    /*
    let ele = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[1]/app-loginhelp/div/div/input')
    await ele.setValue("vkmerk@gmail.com")
    let ele1 = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[2]/app-loginhelp/div/div/input')
    await ele1.setValue("lmbhrl4k;tbnm")
    let ele2 = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[3]/app-loginhelp/div/div/input')
    await ele2.setValue("ovfn3rwokvj3")
    let elemk = await $('/html/body/app-root/app-registerpage/div/div/form/app-helpinput[4]/app-loginhelp/div/div/input')
    await elemk.setValue("lkcnwvkr")

   await browser.debug() 
})*/

/*

Given(/^A web page is opened$/, async function () {
    await browser.url("")
    await browser.setTimeout({implicit: 20000, pageLoad: 10000})
    await browser.maximizeWindow()
})

When(/^Perform web interactions$/, async function(){
    /**
     * Input box
     * Actions: 
     * type to the input box
     * clear the field and type nor just addvalues
     * click and type
     * slow typing
     */
   /*
   await browser.pause(7000)
   await $('/html/body/app-root/app-home/ul/li[1]/a/img').click()
   await browser.pause(7000)
   await $('/html/body/app-root/app-foodpage/div/div/div[7]/button').click()
   await browser.pause(7000)
   await $('/html/body/app-root/app-cart-page/div/div/a').click()
   await browser.pause(7000)
   await $('/html/body/app-root/app-checkout/div/div/div[1]/map/div/button').click()
   await browser.pause(7000)
   await $('/html/body/app-root/app-checkout/div/div/div[2]/div/button').click()
   */
/*
   await (await $('/html/body/app-root/app-home/ul/li[10]/a/img')).scrollIntoView(true)
   await browser.debug() 
})
*/

