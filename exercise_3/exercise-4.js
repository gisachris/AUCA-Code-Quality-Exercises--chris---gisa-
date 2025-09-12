// Implement a JavaScript function to remove duplicate elements from an array.

function duplicateElementRemover(array = []) {
    if (array.length === 0 || !Array.isArray(array)) return []
    return [...new Set(array)]
}