//leetcode 1572 -> matrix diagnoal
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];
// sum of matrix diognal primary is 1+5+9+3+7=25
let sum = 0;

function matrixfunc(mat) {
    let n = mat.length;
    // for primary
    for (let i = 0; i < n; i++) {
        sum += mat[i][i]; // row=0 col=0 value is 1 sum=1 -->  row=1 col=1 value is 5 sum=1+5=6  --> row=2 col=2 value is 9 sum=6+9=14

        // for secondary
        if (i !== n - 1 - i) {
            sum += mat[i][n - 1 - i];
        }
    }
    return sum;
}
console.log(matrixfunc(matrix));


// leetcode 867--> transpose matrix
let tmatrix = [
    [1, 2, 3],
    [4, 5, 6],
];
let row = tmatrix.length;
console.log(row)
let col = tmatrix[0].length;
console.log(col)
let transpose = new Array(col)  // 3
console.log(transpose)

for (let i = 0; i < transpose.length; i++) {
    transpose[i] = new Array(row)
}
for (let i = 0; i < tmatrix.length; i++) {
    for (let j = 0; j < tmatrix[i].length; j++) {
        transpose[j][i] = tmatrix[i][j]
    }
}
console.log(transpose)


// 832 flipping an image