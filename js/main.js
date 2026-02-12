function calc(num1, num2, operation) {

var num1 = Number(prompt("enter the first number"))
var num2 = Number(prompt("enter the second number"))
var operation = prompt("enter the operation")
var result=0

    if (operation == "+") {
         result = num1 + num2;

    }
    else if (operation == "-") {
         result = num1 - num2;
    }
    else if (operation == "*") {
       var result = num1 * num2;
    }
    else if (operation == "/") {
        result = num1 / num2;
    }

    return result
    
}

    console.log("the result =",calc());