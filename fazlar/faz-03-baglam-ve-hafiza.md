# 🧠 Faz 3 — Bağlam & Hafıza

> **Hedef:** Claude'un bir projeyi nasıl "tanıdığını" (`CLAUDE.md`), oturumlar arası nasıl "hatırladığını" (`#` hafıza) ve **bağlam penceresi** kavramını anlamak. Bu faz, Claude'u kişiselleştirmenin temelidir.
>
> **Süre:** ~30 dk · **Ön koşul:** Faz 2 tamamlanmış olmalı.

---

## 📖 Öğren

### 1. `CLAUDE.md` — projenin "kullanım kılavuzu"
`CLAUDE.md`, bir projenin köküne konulan özel bir dosyadır. Claude **her oturumda bunu otomatik okur.** İçine şunları yazarsın:
- Proje ne hakkında, nasıl çalıştırılır
- Kod stili / kuralları
- Dikkat edilmesi gerekenler ("şu klasöre dokunma", "testleri şöyle çalıştır")

> Yani CLAUDE.md = "yeni bir geliştiriciye projeyi anlatan README", ama hedef kitlesi **Claude**.

### 2. `/init` — CLAUDE.md'yi otomatik üret
Yeni bir projede `/init` yazarsın; Claude tüm kodu tarar ve sana bir başlangıç `CLAUDE.md` oluşturur. Sonra onu elle düzenlersin.

### 3. `#` — kalıcı hafıza ekleme
Bir mesaja `#` ile başlarsan (veya `/memory` kullanırsan), Claude o bilgiyi **kalıcı hafızaya** yazar ve **gelecek oturumlarda da hatırlar.**
> Örnek: `# Ben her zaman İngilizce değişken ismi kullanırım` → bir daha söylemene gerek kalmaz.

**Hafızanın katmanları:**
| Katman | Kapsam | Nerede |
|--------|--------|--------|
| Proje hafızası | Sadece bu proje | Projeye özel hafıza dizini |
| Kullanıcı hafızası | Tüm projelerin | Genel kullanıcı dizini |
| `CLAUDE.md` | Bu proje (elle yazılır) | Proje kökü |

### 4. Bağlam penceresi (context window)
Claude'un aynı anda "aklında tutabildiği" metin miktarı sınırlıdır — buna **bağlam penceresi** denir. Oturum uzadıkça dolar.
- Dolmaya yakın → eski kısımlar **özetlenir** (otomatik veya `/compact` ile).
- Çok alakasız yeni işe geçince → `/clear` ile sıfırla.

> 💡 **Ders:** "Claude bir şeyi unuttu" dersen, genelde sebep bağlam penceresinin dolup eski detayların özetlenmesidir. Kalıcı bilgi → `CLAUDE.md` veya `#` hafıza; geçici sohbet → bağlam penceresi.

---

## 🧪 Uygula

- [ ] **3.1 — CLAUDE.md'yi gör:** Projenin köküne bir `CLAUDE.md` oluştur (veya `/init` ile ürettir). İçinde ne var, incele.
- [ ] **3.2 — Hafıza ekle:** Terminale `#` ile başlayan bir not yaz, örneğin:
  `# Bu repo bir öğrenme müfredatı; tüm açıklamalar Türkçe olmalı.`
  → Claude bunu nereye kaydetti? Gelecek oturumda hatırlar mı?
- [ ] **3.3 — Hafızayı doğrula:** `/memory` yaz (varsa) → kayıtlı hafızalarını gör.
- [ ] **3.4 — Bağlamı hisset:** `/compact` çalıştır → konuşma özetlendikten sonra Claude hâlâ projeyi biliyor mu?

---

## 🧠 Ders Çıkar

1. `CLAUDE.md` ile `#` hafıza arasındaki fark nedir? Hangisi ne zaman?
2. "Geçici bağlam" ile "kalıcı hafıza" ayrımını kendi cümlemle nasıl anlatırım?
3. Bir bilgiyi her oturumda tekrar yazmamak için ne yapmalıyım?

---

<div align="center">

[⬅️ Faz 2](./faz-02-slash-komutlari.md) · **Faz 3** · [Faz 4 ➡️ (yakında)](#)

</div>
