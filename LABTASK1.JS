// 1) ADD Function (
function add(a, b) {
    if (a === undefined) a = 0;
    if (b === undefined) b = 0;
    return a + b;
}

// 2) SUBTRACT Function 
function subtract(a = 0, b = 0) {
    return a - b;
}

// 3) MULTIPLY Function 
function multiply(...nums) {
    let result = 1;
    for (let n of nums) {
        result *= n;
    }
    return result;
}

// 4) DIVIDE Function 
function divide() {
    if (arguments.length === 0) {
        return "No numbers provided";
    }

    let result = arguments[0];
    for (let i = 1; i < arguments.length; i++) {
        if (arguments[i] === 0) {
            return "Error: Division by zero";
        }
        result /= arguments[i];
    }
    return result;
}


console.log("Add:", add(5, 10));        
console.log("Add with missing arg:", add(5));  

console.log("Subtract:", subtract(20, 5));     


console.log("Multiply:", multiply(2, 3, 4));   

console.log("Divide:", divide(100, 2, 5));     
console.log("Divide:", divide(20, 2)); 
