// --Non refactored Code--
function reverseString(str) {
    var reversed = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
// --Refactored Code--
function reverseStringRefactored(str = '') {
    if (typeof (str) !== 'string' || str.length === 0) return
    let reversedStringCharArr = str.split().reverse()
    return reversedStringCharArr.join()
}