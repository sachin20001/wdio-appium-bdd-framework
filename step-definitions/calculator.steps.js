const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect, $ } = require('@wdio/globals')

const calculatorPage= require('../pageobjects/calculator.page')



Given('I open the calculator app', async () => {
    console.log("Calculator opened");
    
});

When('I add {int} and {int}', async (num1, num2) => {
    await calculatorPage.tapNumber(num1);
    await calculatorPage.pressPlus();
    await calculatorPage.tapNumber(num2);
    await calculatorPage.pressEquals();
});

Then('result should be {int}', async (expected) => {
    const actual=await calculatorPage.getResult();
    expect(parseInt(actual)).toBe(expected);
    
});

