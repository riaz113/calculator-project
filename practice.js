// function isLeapYear(year) {
//     if ((year % 100 !== 0 && year % 4 === 0) || year % 400===0) {
//         return year+' is a leap year';
//     }
//     else{
//         return year+' is not a leap year';
//     }
// }
// let leapYear=isLeapYear(2024);
// let leapYear1=isLeapYear(2100);
// console.log(leapYear,leapYear1);

function isPrime(num) {
    if (num <= 1) {
        return num + " is not a prime number";
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return num + " is not a prime number";
        }
    }

    return num + " is a prime number";
}
let number1 = isPrime(7);
let number2 = isPrime(12);
// console.log(number1, number2);





let obtainMark = 80;
let totalMark = 100;
const percentage = (obtainMark / totalMark) * 100;
// console.log(percentage.toFixed(2));
const sum = obtainMark + totalMark;
// console.log(sum);
let num = 39;
let num2 = 76;
let num3 = 87
const totalNum = num + num2 + num3;
const modulus = num2 % num;
// console.log(modulus);
// console.log(totalNum/3);
num3 += 10;
// console.log(num3);


// console.log(8 > 6);
// console.log(8 < 6);
// console.log(8 == 6);
// console.log(8 == 8);
// console.log(8<=8);
// console.log(8 >= 8);
// console.log(8 == 8);


let applePrice = 200;
let watermelonPrice = '200';
// console.log(applePrice>watermelonPrice);
// console.log(applePrice < watermelonPrice);
// console.log(applePrice >= watermelonPrice);
// console.log(applePrice <= watermelonPrice);
// console.log(applePrice == watermelonPrice);
// console.log(applePrice === watermelonPrice);

// // let age = 3;
// if (age > 10) {
//     // console.log('go to stadiam');

// }
// else {
//     // console.log('go to home');

// }

// let number = 50;
// if (number <= 100) {
//     // console.log('you passed');

// }
// else {
//     // console.log('you fail');

// }
// let mark = 60;
// if (mark < 50) {
//     console.log('you won a car');
// }
// else if (mark <= 50) {
//     console.log('you won a home');
// }
// else {
//     console.log('you go to home');
// }


// let subMark = 30;
// let atenDess = false;
// if (subMark >= 20) {
//     console.log('you got certificate');
//     if (atenDess) {
//         console.log('you got certificate & scolarship');
//     }
//     else {
//         console.log('aktaw na');
//     }
// }
// else {
//     console.log('hobei na');

// }

// let applePrice2 = 200;
// if (applePrice2 <= 200) {
//     console.log('i will buy apple');
// }
// else {
//     console.log('i dont buy');
// }

// let weight = 60;
// if (weight >= 60) {
//     console.log('i will carry it by myself');
// }
// else {
//     console.log('i will rent a rickshaw');
// }

// let examMark=29;
// if(examMark>=80){
//     console.log('gpa :A+');
// }
// else if(examMark>=70){
//     console.log('gpa:A');
// }
// else if(examMark>=60){
//     console.log('gpa:A-');

// }else if(examMark>=50){
//     console.log('B');

// }
// else if(examMark>=40){
//     console.log('C');

// }
// else if(examMark>=33){
//     console.log('D');

// }
// else{
//     console.log('fail');

// }

// let money = 4000;
// if (money >= 5000) {
//     const discount = money * 10 / 100;
//     const payAmount = money - discount;
//     console.log(payAmount);

// }
// else{
//     console.log(money);

// }

// let money = 40;
// if (money >= 200) {
//     console.log('brow you are rich');
// }
// else {
//     if (money >= 100) {
//         console.log('bro you are fokir');
//     }
//     else {
//         if (money >= 50) {
//             console.log('you are so fokir');
//         }
//         else{
//             console.log('no');

//         }
//     }
// }
let age = 20;
age >= 18 ? console.log('vot dio') : console.log('jaw vago');
