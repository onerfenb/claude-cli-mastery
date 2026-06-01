# ⌨️ Faz 2 — Slash Komutları

> **Hedef:** `/` ile başlayan yerleşik komutları öğrenmek; oturumu yönetmeyi (temizleme, sıkıştırma), modeli/ayarı değiştirmeyi, maliyeti görmeyi ve bir projeye Claude'u tanıtmayı kavramak.
>
> **Süre:** ~25–35 dk · **Ön koşul:** Faz 1 tamamlanmış olmalı.

---

## 📖 Öğren

### Slash komutu nedir?
Doğal dil promptlarından farklı olarak, `/` ile başlayan komutlar **Claude'a değil, CLI aracının kendisine** verilir. Yani bunları ben (model) işlemem; **terminal istemcisi** işler. Bu yüzden çoğunu **sen kendi terminalinde** çalıştırırsın, bana yazmana gerek yoktur.

`/` yazdığında otomatik tamamlanan bir **komut listesi** açılır.

### Bir CLI ustasının ekmek-su komutları

| Komut | Ne yapar? | Ne zaman kullanılır? |
|-------|-----------|----------------------|
| `/help` | Tüm komutları ve kısayolları listeler | Aklında kalmayınca |
| `/clear` | Konuşmayı **sıfırlar** — bağlamı tamamen siler | Yeni, alakasız bir işe başlarken |
| `/compact` | Konuşmayı **özetleyip sıkıştırır** (bağlamı korur) | Uzun oturumda yer açmak için |
| `/model` | Kullanılan modeli değiştirir (Opus/Sonnet/Haiku) | Hız/maliyet/derinlik dengesi için |
| `/config` | Ayarları açar (tema, mod, vb.) | Davranışı kişiselleştirmek için |
| `/cost` | O oturumda harcanan token/maliyeti gösterir | Bütçe takibi için |
| `/init` | Projeyi tarayıp bir `CLAUDE.md` üretir | Yeni bir projeye Claude'u tanıtırken |
| `/resume` | Önceki bir oturuma geri döner | Kaldığın yerden devam |
| `/status` | Oturum/hesap/sürüm durumunu gösterir | Sorun teşhisi |
| `/doctor` | Kurulum sağlığını kontrol eder | Bir şey bozulduğunda |

### 🔑 En kritik ayrım: `/clear` vs `/compact`
- **`/clear`** → hafızayı tamamen siler. Claude önceki konuşmayı **hatırlamaz**. Temiz sayfa.
- **`/compact`** → konuşmayı bir **özete** indirger ama **bağlamı korur**. Uzun oturumda performans/yer için idealdir.

> 💡 Kural: Yeni ve **alakasız** bir işe geçiyorsan `/clear`. Aynı işe devam ama oturum şişmişse `/compact`.

---

## 🧪 Uygula

> Bunların çoğunu **kendi terminalinde** yaz (bana değil). Sonucu gözlemle.

- [ ] **2.1 — Komut listesi:** Terminale `/help` yaz. → Kaç komut var? Tanımadığın hangileri dikkatini çekti?
- [ ] **2.2 — Otomatik tamamlama:** Sadece `/` yaz (Enter'a basma). → Açılan listede ok tuşlarıyla gez. `/co` yazınca liste filtreleniyor mu?
- [ ] **2.3 — Maliyet:** `/cost` yaz. → Şu ana kadar ne kadar token/maliyet harcamışız?
- [ ] **2.4 — Model:** `/model` yaz. → Hangi modeller listeleniyor? (Seçmek zorunda değilsin, sadece gör.)
- [ ] **2.5 — Ayarlar:** `/config` yaz. → Hangi ayarlar var? Tema değiştirmeyi dene.
- [ ] **2.6 — `/compact` (dikkatli):** Oturum birikince `/compact` çalıştır. → Konuşma özetlendi mi, ama Claude hâlâ ne yaptığımızı hatırlıyor mu?

> ⚠️ **`/clear`'ı şimdi deneme!** Bu öğrenme oturumunun bağlamını siler. Onu, gerçekten yeni bir işe geçtiğinde kullanacağız.

---

## 🧠 Ders Çıkar

1. `/clear` ile `/compact` arasındaki farkı kendi cümlelerimle nasıl anlatırım?
2. Slash komutları neden bana (model) değil de istemciye gidiyor — bu ayrım neden önemli?
3. Günlük işimde en sık hangi 3 slash komutunu kullanacağım?

---

<div align="center">

[⬅️ Faz 1](./faz-01-ilk-temas.md) · **Faz 2** · [Faz 3 ➡️ (yakında)](#)

</div>
