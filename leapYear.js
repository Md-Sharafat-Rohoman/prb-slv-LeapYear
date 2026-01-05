function isLeapYear1(year) {
    if (year % 4 === 0) {
        return true;
    }
    return false;
}
console.log(isLeapYear1(2053))
console.log(isLeapYear1(2052))


function isLeapYear2(year) {
    if (year % 400 === 0) {
        return true
    }
    else if (year % 400 !== 0 && year % 100 === 0) {
        return false;
    }
}
console.log(isLeapYear2(2100))
console.log(isLeapYear2(2000))


function isLeapYear3(year) {
    if (year % 400 === 0) {
        return true
    }
    else if (year % 100 === 0) {
        return false
    }
}
console.log(isLeapYear3(2100))


function isLeapYear4(year) {
    if (year % 400 === 0) {
        return true;
    }
    else if (year % 100 === 0) {
        return false;
    }
    else if (year % 4 === 0) {
        return true;
    }
    else {
        return false;
    }
}
const isLipi1 = isLeapYear4(2100);
const isLipi2 = isLeapYear4(2400);
const isLipi3 = isLeapYear4(1900);
const isLipi4 = isLeapYear4(2052);

console.log(isLipi1, isLipi2, isLipi3, isLipi4);
