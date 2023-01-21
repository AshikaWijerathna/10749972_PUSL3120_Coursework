  import { BeforeStep } from "@wdio/cucumber-framework"
  import allure from "@wdio/allure-reporter"
  BeforeStep(function (){
    //@ts-ignore
    this.testid = browser.options.testid
 })