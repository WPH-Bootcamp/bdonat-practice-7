// MATH OPERATORS

// 1. Unary, Binary, dan Operand
/*
    -. Unary -> Operator yang hanya bekerja pada 1 operand
    -. Binary -> Operator yang membutuh 2 operand
    -. Operand -> Nilai/Variabel yang dioperasi oleh operator
*/
// -. UNARY
let x = +1;
let y = -x;
console.log(y);
console.log(x++); // -> Postfix = Tidak langsung mengembalikan nilai pada variabel
console.log(++x); // -> Prefix = langsung mengembalikan nilai pada variabel
console.log(--x);
console.log(x--);

// -. BINARY
let a = 10;
let b = 20;
let c = a + b;

console.log(c);

// 2. Operator Aritmatika
// Operator yang digunakan untuk menjalankan operasi matematika
/*
    -. Penjumlahan (+)
    -. Pengurangan (-)
    -. Perkalian (*)
    -. Pembagian (/)
    -. Pemangkatan (**)
    -. Modulus/Sisa bagi (%)
*/
// Contoh :
console.log(10 + 2);

// 3. Operator Assignment / Penugasan (=)
/*
    -. Penugasan (=)
    -. Penjumlahan dan Penugasan (+=)
    -. Pengurangan dan Penugasan (-=)
    -. Perkalian dan Penugasan (*=)
    -. Pembagian dan Penugasan (/=)
    -. Pemangkatan dan Penugasan (**=)
    -. Modulus dan Penugasan (%=)
*/
let nilai = 10;
// Penjumlahan dan Penugasan (+=)
console.log((nilai += 5));

/*
    Penjumlahan dan Penugasan :
    nilai += 5
    -> nilai = nilai + 5 
*/

// Pengurangan dan Penugasan (-=)
console.log((nilai -= 2));

/*
    Pengurangan dan Penugasan :
    nilai -= 2
    -> nilai = nilai - 2
*/

// Perkalian dan Penugasan (*=)
console.log((nilai *= 2));
// Pembagian dan Penugasan (/=)
console.log((nilai /= 10));
// Pemangkatan dan Penugasan (**=)
console.log((nilai **= 2));
// Modulus dan Penugasan (%=)
console.log((nilai %= 10));

// NOTES: PEMBAHASAN MODULUS
console.log(5 / 2);
console.log(5 % 2);

console.log("===========");

// 4. Operator Increment (++) dan Decrement (--)
/*
    -. Increment -> Menaikkan nilai
    -. Decrement -> Menurunkan nilai
*/
// 1. Postfix -> Mengembalikan nilai sebelum penambahan/pengurangan.
let angka = 10;
console.log(angka++);
console.log(angka);

console.log(angka--);
console.log(angka);

console.log("===========");

// 2. Suffix ->  Menambahkan/Mengurangkan nilai dan mengembalikan nilai setelah penambahan/pengurangan
let angka2 = 20;
console.log(++angka2);
console.log(--angka2);

console.log("===========");

// 5. Konversi Tipe dengan Operator
const str = "123";
const val = +str;
console.log(typeof val);
