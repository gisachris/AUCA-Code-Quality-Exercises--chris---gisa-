// --Non Refactored Code--
function mult(x, y) {
    return x * y;
}
// --Refactored Code--
function multiplyNumbers(...numbers) {
    if (numbers.length === 0 || numbers.filter(num => typeof (num) !== 'number').length > 0) return
    return numbers.reduce((acc, curr) => acc * curr)
}
