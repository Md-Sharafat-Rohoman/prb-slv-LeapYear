function isLeapYear1(year){
    if(year % 4 === 0){
        return true;
    }
    return false;
}
console.log(isLeapYear1(2053))
console.log(isLeapYear1(2052))


function isLeapYear2(year){
    if(year % 400 === 0){
        return true
    }
    else if(year % 400 !== 0 && year % 100 === 0){
        return false;
    }
}
console.log(isLeapYear2(2100))
console.log(isLeapYear2(2000))