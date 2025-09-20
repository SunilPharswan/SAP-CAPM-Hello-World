const cds = require('@sap/cds')

class HelloService extends cds.ApplicationService{
    sayHello(name){
        return "Hello "+name;
    }
    addNum(num1,num2){
        return num1+num2;
    }
    multiplyNum(num1,num2){
        return num1*num2;
    }
    getCurrentDateTime(){
        return new Date().toISOString();
    }
}

module.exports = HelloService;