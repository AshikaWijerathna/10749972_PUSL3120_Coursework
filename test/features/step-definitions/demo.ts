import {Given, When, Then} from "@cucumber/cucumber";
import chai from "chai"

/*
Given(/^Google page is opened$/, async function(){
    console.log("Before openning the browser...");
    await browser.url('https://www.google.com')
    await browser.pause(7000)
    console.log("After openning the browser")
})

When(/^Search with (.*)/, async function(SearchItem){
    console.log(`>> SearchItem: ${SearchItem}`);
    let ele = await $(`[name=q]`)
    await ele.setValue(SearchItem)
    await browser.keys("Enter")
})

Then(/^Click on the first search result$/, async function(){
    let ele = await $(`<h1>`)
    ele.click()
})

Then(/^URL should match (.*)$/,async function(ExpectedURL){
    console.log(`>> ExpectedURL: $(ExpectedURL)`)
    let url = await browser.getUrl()
    chai.expect(url).to.equal(ExpectedURL) 
})
*/


/** 
 * Web Interaction
 */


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
    let ele = await $(`[type="email"]`)
    await ele.click()
    await ele.addValue("mveifvmrk@gmail.com")
    let ele1 = await $(`[type="password"]`)
    await ele1.click()
    await ele1.addValue("enteremail")


   browser.pause(2000000)
     
})

