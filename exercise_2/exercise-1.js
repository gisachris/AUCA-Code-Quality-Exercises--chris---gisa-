// --Non Refactored Code--
function calculateAverage(numbers) {
    var sum = 0;
    var count = 0;
    for (var i = 0; i < numbers.length; i++) {
        sum += numbers[i];
        count++;
    }
    var average = sum / count;
    return average;
}

// --Refactored Code--
function calculateAverageRefactored(numbers = []) {
    if (numbers.length === 0) return 0

    const sum = numbers.reduce((acc, curr) => acc + curr, 0)
    return sum / numbers.length
}