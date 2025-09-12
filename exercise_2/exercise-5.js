// --Non Refactored Code--
function calculateFactorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        var factorial = 1;
        for (var i = 2; i <= n; i++) {
            factorial *= i;
        }
        return factorial;
    }
}
// --Refactored Code--
function calculateFactorialRefactored(n) {
    if (typeof (n) !== 'number') return
    let factorial = n
    for (let i = 1; i <= factorial; i++) {
        factorial *= i
    }
    return factorial
}