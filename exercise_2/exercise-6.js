// --Non Refactored Code--
function maxNumber(a, b, c) {
    if (a > b && a > c) {
        return a;
    } else {
        if (b > a && b > c) {
            return b;
        } else {
            return c;
        }
    }
}
// --Refactored Code--
function maxNumberRefactored(...numbers) {
    if (numbers.length === 0 || numbers.filter(num => typeof (num) !== 'number').length > 0) return
    return Math.max(...numbers)
}