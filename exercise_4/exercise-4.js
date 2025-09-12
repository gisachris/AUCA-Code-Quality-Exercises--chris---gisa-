// Implement a JavaScript function to calculate the Fibonacci sequence up to a given number.

function fibonnaciSequenceCounter(number) {
    if (number <= 0) return []
    if (number === 1) return [0]
    
    const sequence = [0, 1]
    while (sequence[sequence.length - 1] + sequence[sequence.length - 2] <= number) {
        sequence.push(sequence[sequence.length - 1] + sequence[sequence.length - 2])
    }
    return sequence
}