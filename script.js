function kareAl(sayi) {
    return sayi * sayi;
}

function faktoriyel(sayi) {
    if (sayi === 0 || sayi === 1) 
        return 1;
    let sonuc = 1;
    for (let i = 2; i <= sayi; i++) {
        sonuc *= i;
    }
    return sonuc;
}

function ciftMi(sayi) {
    return sayi % 2 === 0;
}

console.log("Soru 1.1");
console.log("5'in karesi: " + kareAl(5));

console.log("Soru 1.2 ");
console.log("5! = " + faktoriyel(5));

console.log("Soru 1.3");
console.log("4 çift sayıdır: " + ciftMi(4));

const toplama = (a, b) => a + b;
const carpma = (a, b) => a * b;
const buyuklukKontrol = (sayi1, sayi2) => sayi1 > sayi2 ? sayi1 : sayi2;

console.log("Soru 2.1");
console.log(toplama(8, 12));

console.log("Soru 2.2");
console.log(carpma(6, 7));

console.log("Soru 2.3");
console.log(buyuklukKontrol(15, 8));

const sayilar = [3, 7, 12, 5, 8, 21, 4, 9, 15, 6];

const ucKati = sayilar.map(num => num * 3);
console.log("Soru 3.1");
console.log(ucKati);

const ondanBuyukler = sayilar.filter(num => num > 10);
console.log("Soru 3.2");
console.log(ondanBuyukler);

const tekSayilar = sayilar.filter(num => num % 2 !== 0);
console.log("Soru 3.3");
console.log(tekSayilar);


// --- 4. reduce ile Hesaplamalar ---
const toplam = sayilar.reduce((acc, curr) => acc + curr, 0);
console.log("Soru 4.1");
console.log(toplam);

const enBuyuk = sayilar.reduce((max, curr) => curr > max ? curr : max, sayilar[0]);
console.log("Soru 4.2");
console.log(enBuyuk);

const enKucuk = sayilar.reduce((min, curr) => curr < min ? curr : min, sayilar[0]);
console.log("Soru 4.3");
console.log(enKucuk);

const kitap = {
    baslik: "Sefiller",
    yazar: "Victor Hugo",
    yil: 1862,
    sayfaSayisi: 1248
};

console.log("Soru 5.1");
for (let anahtar in kitap) {
    console.log(anahtar + ": " + kitap[anahtar]);
}

const ogrenci = {
    ad: "Ayşe",
    soyad: "Demir",
    numara: 2021001234,
    dersler: ["Matematik", "Fizik", "Programlama"]
};

console.log("Soru 5.2");
const jsonString = JSON.stringify(ogrenci);
console.log(jsonString);

const geriDonusenNesne = JSON.parse(jsonString);
console.log(geriDonusenNesne.ad);


class Kitap {
    constructor(baslik, yazar, yil, fiyat) {
        this.baslik = baslik;
        this.yazar = yazar;
        this.yil = yil;
        this.fiyat = fiyat;
    }

    bilgiVer() {
        return "Başlık: " + this.baslik + ", Yazar: " + this.yazar + ", Yıl: " + this.yil;
    }

    fiyatGuncelle(yeniFiyat) {
        this.fiyat = yeniFiyat;
    }

    indirimUygula(yuzde) {
        this.fiyat = this.fiyat - (this.fiyat * yuzde / 100);
    }
}

const kitap1 = new Kitap("Suç ve Ceza", "Dostoyevski", 1866, 120);
const kitap2 = new Kitap("Yüzüklerin Efendisi", "JRR Tolkien", 1954, 180);
const kitap3 = new Kitap("Hayvan Çiftliği", "George Orwell", 1945, 90);

console.log("Soru 6.2");
console.log(kitap1.bilgiVer());
console.log(kitap2.bilgiVer());
console.log(kitap3.bilgiVer());

console.log("Soru 6.3");
kitap1.indirimUygula(10);
kitap2.indirimUygula(10);
kitap3.indirimUygula(10);

console.log(kitap1.baslik + " indirimli fiyatı: " + kitap1.fiyat + " TL");
console.log(kitap2.baslik + " indirimli fiyatı: " + kitap2.fiyat + " TL");
console.log(kitap3.baslik + " indirimli fiyatı: " + kitap3.fiyat + " TL");


console.log("Soru 7.1");
for (let i = 1; i <= 5; i++) {
    let satir = "";
    for (let j = 1; j <= i; j++) {
        satir += "* ";
    }
    console.log(satir.trim());
}

console.log("Soru 7.2");
const numbers = [5, 12, 8, 23, 7, 31, 4, 19];
let sira = 0;
while (sira < numbers.length) {
    if (numbers[sira] > 20) {
        console.log("20'den büyük ilk sayı: " + numbers[sira]);
        break;
    }
    sira++;
}