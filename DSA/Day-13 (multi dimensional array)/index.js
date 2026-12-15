let x = 1221;
let origninal = x
let reverse = 0

while (x > 0) { // 1221   122   12    1
    let lastDigit = x % 10  // 1   2    2    1
    reverse = reverse * 10 + lastDigit // 1   1*10+2=12   12*10+2=122 122*10+1=1221
    console.log(reverse)
    x = Math.floor(x / 10)
}
console.log(x)
let isPalindrome = origninal === reverse ? "palindrome" : "not palindrome"
console.log(isPalindrome)

console.log(Math.floor(123 / 10))


function RomanToInt(str) {
 
    const romanMap = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000
    };
    let total = 0
    for (let i = 0; i < str.length; i++) {
        const curr = romanMap[str[i]]
        const next = romanMap[str[i + 1]]
        total += curr < next ? -curr : curr
    }
    return Number(total)
}
console.log(RomanToInt("XI"))
