# 🎬 Faz 1 — İlk Temas

> **Hedef:** Claude Code oturumunun anatomisini tanımak; doğru promptlamayı, izin modlarını, `@` dosya referansını ve oturumu kontrol etme yollarını (kesme, geri alma) öğrenmek.
>
> **Süre:** ~20–30 dk · **Ön koşul:** Terminalde `claude` çalışıyor olmalı.

---

## 📖 Öğren

### 1. Oturum anatomisi
`claude` yazıp Enter'a bastığında bir **REPL** (sürekli çalışan etkileşim döngüsü) açılır:

```text
┌──────────────────────────────────────────┐
│  > buraya yazarsın                         │  ← prompt giriş alanı
└──────────────────────────────────────────┘
   ⏵⏵ accept edits on (shift+tab to cycle)     ← alttaki durum satırı: mod + ipuçları
```

- Sen yazarsın, Claude cevap verir ve **araçlar (tool) kullanarak** dosya okur/yazar, komut çalıştırır.
- Üstte değil, **altta** durum bilgisi görürsün: hangi izin modundasın, hangi model, vb.

### 2. İyi prompt = net niyet + bağlam
Claude bir komut satırı aracı değil, bir **asistandır**. Doğal dille konuşursun:

- ❌ Zayıf: *"dosya yap"*
- ✅ Net: *"`pratik/` klasöründe `index.html` adında, sadece 'Merhaba Pano' yazan bir başlık içeren minimal bir HTML dosyası oluştur."*

### 3. İzin modları (ÇOK ÖNEMLİ)
Claude senin dosyalarını değiştirmeden önce **izin ister**. `Shift+Tab` ile modlar arasında geçersin:

| Mod | Anlamı | Ne zaman? |
|-----|--------|-----------|
| **normal** (varsayılan) | Her değişiklik için tek tek sorar | Keşif, güvensiz işler |
| **accept edits** | Dosya düzenlemelerini otomatik kabul eder | Net, güvendiğin işler |
| **plan mode** | Hiçbir şeye dokunmaz, sadece plan yapar | Önce düşünmek istediğinde |

### 4. `@` ile dosya referansı
Bir dosyayı prompt'una eklemek için `@` yazıp dosya adını seçersin:
> *"@index.html dosyasındaki başlığı 'Görev Panom' olarak değiştir."*

Bu, Claude'un doğru dosyaya odaklanmasını sağlar — tıklanabilir ve nettir.

### 5. Oturumu kontrol etmek
- **Esc** → Claude çalışırken durdurur (yanlış yöne gidiyorsa hemen bas).
- **Esc Esc** (çift) → Konuşmada geriye dönüp önceki bir mesajı düzenlersin.
- **Ctrl+C** → Çıkış / iptal. **Ctrl+D** → oturumu kapatır.
- **↑ / ↓** → önceki promptların arasında gezinme.

---

## 🧪 Uygula

> Aşağıdakileri **sırayla, kendin yazarak** dene. Her birinden sonra ne olduğunu gözlemle.

- [ ] **1.1 — İlk dosya:** Claude'a şunu yaz:
  *"`pratik/index.html` oluştur: içinde sadece 'Kişisel Mini Pano' yazan bir `<h1>` başlık olsun, başka hiçbir şey olmasın."*
  → **Gözlemle:** İzin istedi mi? Hangi araç (Write) kullanıldı?

- [ ] **1.2 — İzin modunu değiştir:** Terminalde `Shift+Tab`'a bas, durum satırının nasıl değiştiğini izle. Modlar arasında 1 tur at, sonra **accept edits** modunda bırak.

- [ ] **1.3 — `@` ile düzenle:** Şunu yaz:
  *"@pratik/index.html dosyasına başlığın altına 'Bugün harika bir gün' yazan bir paragraf ekle."*
  → **Gözlemle:** `@` yazınca dosya önerileri çıktı mı?

- [ ] **1.4 — Kesme refleksi:** Claude'a kasıtlı olarak büyük bir iş ver (*"bu projeye 10 sayfalık dökümantasyon yaz"*) ve cevap üretmeye başlar başlamaz **Esc**'e bas. → **Gözlemle:** Durdu mu?

- [ ] **1.5 — Sonucu gör:** `pratik/index.html` dosyasını dosya gezgininden çift tıkla, tarayıcıda aç. Yaptıklarını gözünle gör.

---

## 🧠 Ders Çıkar

Faz bitince şu soruları kendine sor ve cevaplarını [`../ders-notlari/lessons-learned.md`](../ders-notlari/lessons-learned.md) dosyasına ekle:

1. İzin modları arasındaki fark ne işime yaradı?
2. Net prompt ile belirsiz prompt arasında sonuç farkı oldu mu?
3. `@` referansı olmadan da olur muydu? Neden faydalı?
4. Hangi kısayol benim için en kritik?

---

<div align="center">

[⬅️ README](../README.md) · **Faz 1** · [Faz 2 ➡️ (yakında)](#)

</div>
