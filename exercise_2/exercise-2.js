// --Non Refactored Code--
function greet(name) {
    if (name) {
        return "Hello, " + name + "!";
    } else {
        return "Hello!";
    }
}

// --Refactored Code--
function greetByName(name = '') {
    if (!typeof (name) === 'string' || name.length === 0) return 'Hello!'
    return `Hello ${name}!`
}