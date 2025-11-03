// 1. EXPLICIT CONVERSION
/*
    Method Conversion :
    -. Number()
    -. String()
    -. Boolean()
    -. Array()
    -. Object()
*/

// 1. STRING -> NUMBER
let angka = "2";
console.log(typeof angka);
console.log(angka);
let angkaAsli = Number(angka);
console.log(typeof angkaAsli);
console.log(angkaAsli);

// 2. BOOLEAN -> NUMBER
let benar = true;
console.log(benar);
let angka1 = Number(benar);
console.log(angka1);

// 2. IMPLICIT CONVERSION
const result1 = "5" + 2;
console.log(result1);

const result2 = "5" * 2;
console.log(result2);

const result3 = "10" - 2;
console.log(result3);

const result4 = true + 2;
console.log(result4);

console.log("5" == 5); // -> Tidak membandingkan tipe data, hanya melihat value
console.log("5" === 5); // -> Membandingkan tipe data dan value
