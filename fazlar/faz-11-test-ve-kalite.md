# 🧪 Faz 11 — Test & Kalite Güvencesi

> **Hedef:** Claude CLI ile **test yazmayı**, TDD döngüsünü yürütmeyi ve kod kalitesini ölçülebilir biçimde güvence altına almayı öğrenmek. "Çalışıyor gibi" ile "kanıtlanmış çalışıyor" arasındaki farkı kapatmak.
>
> **Süre:** ~30 dk · **Ön koşul:** Faz 10 tamamlanmış olmalı (bir özelliği uçtan uca CLI ile teslim edebiliyor olmak).

---

## 📖 Öğren

### Neden test? Neden CLI ile?
Kod yazmak işin yarısı; **doğruluğunu kanıtlamak** diğer yarısı. Claude CLI burada güçlü bir eştir: testleri o yazabilir, çalıştırabilir, kırmızıyı yeşile çevirebilir — ama **yönü sen verirsin**. Asistanın testi sırf "geçsin" diye uydurmasına izin verme; testin **davranışı** doğrulaması gerekir.

### TDD Döngüsü: RED → GREEN → REFACTOR
Test Odaklı Geliştirme'nin kalbi üç adımlı bir ritimdir:

| Adım | Anlamı | Beklenen sonuç |
|------|--------|----------------|
| 🔴 **RED** | Önce testi yaz | Test **başarısız** olmalı (henüz kod yok) |
| 🟢 **GREEN** | Testi geçirecek **en az** kodu yaz | Test **geçer** |
| 🔵 **REFACTOR** | Davranışı bozmadan iyileştir | Test **hâlâ geçer** |

> ⚠️ **Altın kural:** Test ilk çalıştırmada başarısız olmazsa, testin gerçekten bir şey ölçtüğünden emin olamazsın. RED adımını atlama.

### Test piramidi
```text
        ▲  E2E (az sayıda, yavaş, en değerli akışlar)
       ▲▲  Entegrasyon (modüller birlikte çalışıyor mu?)
      ▲▲▲  Birim (çok sayıda, hızlı, tek fonksiyon/davranış)
```
Tabandan başla: çok sayıda hızlı **birim testi**, daha az **entegrasyon**, en tepede kritik kullanıcı akışları için birkaç **E2E** testi.

### `tdd-guide` agent'ı
CLI'da test işleri için özel bir uzman var. Faz 6'da tanıştığın subagent mantığını hatırla:

```text
> tdd-guide agent'ını kullanarak "Kişisel Mini Pano"daki
> görev-ekleme fonksiyonu için önce testleri yaz, sonra implementasyonu yap.
```
Bu agent **önce-test** disiplinini zorlar ve %80+ kapsam hedefler.

### İyi test = AAA deseni
Okunaklı testler üç parçaya bölünür:

```js
test('boş başlık verildiğinde görev eklemez', () => {
  // Arrange — hazırlık
  const pano = yeniPano();

  // Act — eylem
  const sonuc = gorevEkle(pano, '');

  // Assert — doğrulama
  expect(sonuc.gorevler.length).toBe(0);
});
```
İsimler **davranışı** anlatmalı: `"X yapıldığında Y olur"`. `test1`, `test2` gibi isimlerden kaçın.

---

## 🧪 Uygula

> Bu egzersizleri **"Kişisel Mini Pano"** pratik projesi üzerinde yap. Sen yaz, sonucu birlikte gözlemleyelim.

- [ ] **11.1 — RED:** Panoya yeni bir küçük davranış seç (örn. "boş başlıklı görev eklenmemeli"). Claude'dan **önce sadece testi** yazmasını iste. Çalıştır ve **başarısız** olduğunu gözlemle.
- [ ] **11.2 — GREEN:** Şimdi Claude'a testi geçirecek **en az** kodu yazdır. Tekrar çalıştır → yeşile dönmeli.
- [ ] **11.3 — REFACTOR:** Davranışı bozmadan kodu sadeleştirmesini iste. Test hâlâ geçiyor mu? Doğrula.
- [ ] **11.4 — `tdd-guide` ile bir döngü:** Aynı işi bu kez `tdd-guide` agent'ına delege et. Yaklaşımı senin elle yürüttüğünden nasıl farklı?
- [ ] **11.5 — Kapsam (coverage):** Claude'a test kapsamını ölçmesini ve **hangi satırların test edilmediğini** raporlamasını iste. Boşlukları birlikte kapatın.
- [ ] **11.6 — Yeşili koru (Stop hook fikri):** Faz 7'yi hatırla — oturum sonunda testleri otomatik çalıştıran bir **Stop hook** taslağı tasarla (yazmasan bile mantığını planla).

---

## 🧠 Ders Çıkar

1. Bir testin "geçmesi" ile "doğru şeyi ölçmesi" arasındaki farkı kendi cümlemle nasıl açıklarım? RED adımı bu farkı neden açığa çıkarır?
2. Claude'a "testi geçir" demek ile "şu davranışı doğrulayan test yaz" demek arasında üretilen sonuç nasıl değişiyor? Yönü nasıl daha iyi veririm?
3. Hangi tekrarlı doğrulama işimi bir hook'a veya `tdd-guide` agent'ına devrederek hata yakalama hızımı artırabilirim?

---

<div align="center">

[⬅️ Faz 10](./faz-10-usta-workflow.md) · **Faz 11** · [Faz 12 ➡️ (yakında)](#)

</div>
