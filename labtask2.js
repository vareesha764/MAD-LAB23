function SolveThis(inputObj) {
    let res = {}; 

    for (let key in inputObj) {
        let values = inputObj[key];

        switch (key) {
            case "sum":
                res[key] = values.reduce((a, b) => a + b, 0);
                break;
            case "max":
                res[key] = Math.max(...values);
                break;
            case "min":
                res[key] = Math.min(...values);
                break;
            case "round":
                res[key] = values.map(v => Math.round(v));
                break;
            case "abs":
                res[key] = values.map(v => Math.abs(v));
                break;
            case "ceil":
                res[key] = values.map(v => Math.ceil(v));
                break;
            case "floor":
                res[key] = values.map(v => Math.floor(v));
                break;
            case "random":
                res[key] = Math.random(); 
                break;
            default:
                res[key] = "invalid Operation" ;
        }
    }
    return res;
}

console.log(SolveThis({
    sum: [3, 2, 4],max: [2, 4, 3, 5],min: [5, 3, 4, 3],
    round: [3.2, 4.7],abs: [-5, -2, 3],
    ceil: [3.1, 4.2],floor: [3.9, 4.8],
    random: []
}));

