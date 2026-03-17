const locators =require('../utils/locatorLoader')

class CalculatorPage{

    async tapNumber(num){
        await $(`~${num}`).click();
    }

    async pressPlus(){
        console.log("here is the logs ",locators)
        console.log("here is the logs ",locators.Calculator)
        await $(locators.Calculator.plus).click();
    }

    async pressEquals(){
        
        await $(locators.Calculator.equals).click();
    }

    async getResult() {
        const result=await $(locators.Calculator.result).getText();
        return result;
    }
}

module.exports =new CalculatorPage();