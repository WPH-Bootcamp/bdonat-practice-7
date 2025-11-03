// CONDITIONAL STATEMENT
/*
    1. if STATEMENT -> sebuah kondisi yang hanya membutuhkan 1 kondisi saja tanpa kondisi alternatif lain
    2. if/else STATEMENT -> sebuah kondisi yang hanya membutuhkan 1 kondisi saja namun menggunakan kondisi alternatif lain
    3. if/else if/else STATEMENT -> kondisi yang membutuhkan 2 atau lebih paramater kondisi dan menggunakan kondisi alternatif lain
    4. Operator Ternary 
    5. Operator Logika OR (||)
*/

let umur = 20;
// 1. IF STATEMENT
/*
    Pattern :
    if(kondisi){}
*/
if (umur >= 18) {
  console.log("sudah bisa membuat sim");
}

// 2. IF/ELSE STATEMENT
/*
    Pattern :
    if(kondisi){

    }else{

    }
*/
if (umur >= 18) {
  console.log("sudah bisa membuat sim");
} else {
  console.log("belum bisa membuat sim, coba lagi tahun depan");
}

// 3. IF/ELSE IF/ELSE STATEMENT
if (umur >= 18) {
  console.log("sudah bisa membuat sim");
} else if (umur == 17) {
  console.log(
    "sudah bisa daftar buat sim, namun tunggu 18 tahun untuk membuat sim"
  );
} else {
  console.log("belum bisa membuat sim, coba lagi tahun depan");
}

// 4. OPERATOR TERNARY (? :)-> Shortcut if/else Statement
/*
    PATTERN:
    <kondisi> ? "kondisi benar" : "kondisi salah"
*/
let result =
  umur >= 18
    ? "sudah bisa membuat sim"
    : "belum bisa membuat sim, coba lagi tahun depan";

console.log(result);

// CONTOH KASUS
let username = "ucup123";
let password = "thebestucup";
if (username === "ucup123") {
  console.log("Username udah bener nih...");
  console.log("silahkan masukkan password");
  if (password === "thebestucup") {
    console.log(`Selamat datang ${username}`);
  } else {
    console.log("PASSWORD LU SALAH BOSSS.....");
  }
} else {
  console.log("USERNAME LU AJA SALAH....");
}

let login =
  username === "ucup123"
    ? password === "thebestucup"
      ? `Selamat datang ${username}`
      : "PASSWORD LU SALAH BOSSS....."
    : "USERNAME LU AJA SALAH....";

console.log(login);

// 5. OPERATOR LOGIKA OR (||)
// Jika kondisi1 benar (true), maka seluruh ekspresi akan true. Jika kondisi1 salah (false), maka kondisi2 akan diperiksa. Jika salah satu kondisi benar, maka seluruh ekspresi akan true.

let isWeekend = false;
let isHoliday = true;

if (isWeekend || isHoliday) {
  console.log("relax your day, cause it's weekend or holiday time");
} else {
  console.log("it's okay to enjoy your stressful monday");
}
