// Mini Pano'nun çekirdek görev mantığının testleri.
// Node'un DAHİLİ test çalıştırıcısıyla koşar: `node --test` (kurulum gerekmez).

const test = require("node:test");        // dahili test modülü
const assert = require("node:assert");    // dahili doğrulama modülü

// Test edeceğimiz saf (pure) fonksiyonlar — DOM'dan bağımsız oldukları için test edilebilir
const { gorevEkle, gorevSil } = require("./gorev-mantik.js");

// AAA deseni: Arrange (hazırla) → Act (uygula) → Assert (doğrula)

test("boş başlık verildiğinde görev eklenmez", () => {
  const sonuc = gorevEkle([], "   ");          // sadece boşluk
  assert.strictEqual(sonuc.length, 0);
});

test("geçerli görev listeye eklenir", () => {
  const sonuc = gorevEkle([], "Süt al");
  assert.deepStrictEqual(sonuc, ["Süt al"]);
});

test("baştaki/sondaki boşluklar temizlenir", () => {
  const sonuc = gorevEkle([], "  Spor yap  ");
  assert.deepStrictEqual(sonuc, ["Spor yap"]);
});

test("index'e göre doğru görev silinir", () => {
  const sonuc = gorevSil(["a", "b", "c"], 1);
  assert.deepStrictEqual(sonuc, ["a", "c"]);
});

test("orijinal dizi değiştirilmez (immutability)", () => {
  const orijinal = ["a"];
  gorevEkle(orijinal, "b");                     // ekleme yeni dizi döndürmeli
  assert.deepStrictEqual(orijinal, ["a"]);      // orijinal aynı kalmalı
});
