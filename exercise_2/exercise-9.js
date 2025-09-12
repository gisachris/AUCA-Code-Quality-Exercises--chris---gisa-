// --Non Refactored Code--
function calculateMatrixSum(matrix) {
    var sum = 0;
    for (var i = 0; i < matrix.length; i++)
        for (var j = 0; j < matrix[i].length; j++)
            sum += matrix[i][j];
    return sum;
}
// --Refactored Code--
function calculateMatrixSumRefactored(matrix = []) {
    if (!matrix.length) return 0
    return matrix.flat().reduce((sum, num) => sum + num, 0)
}