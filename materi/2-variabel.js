// Variabel (wadah) -> Cara untuk menyimpan sebuah data atau value
/*
    Struktur Membuat Variabel :

    Declaration Nama_Variabel = Value;
    
    Contoh :
    let namaAsli = "Dicky" -> Aturan penamaan (Casing) -> Camel Case
*/

// Declaration Variable:
/*
    1. var -> Global Scope, dapat dideklarasikan dan didefinisikan ulang
    2. let -> Block Scope dan dapat di definisikan ulang namun tidak dapat dideklarasikan ulang
    3. const -> Block Scope dan tidak dapat di definisikan ataupun dideklarasikan ulang

    Notes : 
    scope -> {} yang ada kurung kurawal
*/

// 1. VAR
var umur = 21;
console.log(umur);
var umur = 22;
console.log(umur);
umur = 30;
console.log(umur);

var negara = "Indonesia";
{
  var negara = "Brazil";
  console.log(negara);
}
console.log(negara);

// 2. LET
let alamat = "Jl Untung Suro";
console.log(alamat);
alamat = "Jl Juanda";
console.log(alamat);

let nation = "USA";
{
  let nation = "Uganda";
  console.log(nation);
}
console.log(nation);

// 3. CONST
const angkaWajib = 20;
console.log(angkaWajib);

/*
    switch(){
    }

    if(){
    }

    function namaFunc(){
    }

    while(){
    }

    for(){
    }

    class{
    }

*/
