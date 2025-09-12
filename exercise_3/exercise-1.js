// Write a function(s) that checks the level of nesting of an array. Then, use that function to flatten the array into a single-dimensional array.

function arrayFlattener(array = []) {
    if (array.length === 0 || !Array.isArray(array)) return []
    let result = [];

    for (let element of arr) {
        if (Array.isArray(element)) {
            result.push(...arrayFlattener(element));
        } else {
            result.push(element);
        }
    }

    return result;
}
