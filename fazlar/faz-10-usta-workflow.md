# 🏆 Faz 10 — Usta Workflow

> **Hedef:** Öğrenilen her şeyi birleştirip bir özelliği **uçtan uca, sadece CLI ile** teslim etmek: plan → uygula → uzman incelemesi → commit. Bu, gerçek bir CLI ustasının iş akışıdır.
>
> **Süre:** ~30 dk · **Ön koşul:** Faz 1-9 tamamlanmış olmalı.

---

## 📖 Öğren

### Usta zinciri
Tek tek öğrendiğimiz beceriler, gerçek işte **bir zincir** halinde akar:

```text
1) Plan Modu (Faz 4)      → ne yapacağımı planla, onayla
2) Uygula                 → onaylı planı koda dök
3) code-reviewer (Faz 6)  → uzman incelemesi al, düzelt
4) Commit (Faz 5)         → anlamlı bir kayıt noktası
5) (sonra) Test (Faz 11)  → doğruluğu kanıtla
```

> Fark şu: Artık tek tek komut çalıştırmıyorsun; **bir akışı yönetiyorsun.** Kontrol sende, hız Claude'da.

### Capstone özellik: kalıcı kayıt (localStorage)
Faz 4'te **YAGNI** gereği ertelediğimiz özelliği şimdi ekliyoruz: görevler tarayıcı kapanınca kaybolmasın. "Gereksinim gerçek olunca ekle" ilkesinin uygulamasıdır — artık gerçek bir final özelliği olarak anlamlı.

---

## 🧪 Uygula

- [ ] **10.1 — Planla:** Plan moduna geç, *"Mini Pano'ya localStorage ile kalıcı kayıt ekle"* de. Planı incele/onayla.
- [ ] **10.2 — Uygula:** Onaylı planı koda döktür.
- [ ] **10.3 — İncelet:** `code-reviewer` ajanına gönder, bulguları uygula.
- [ ] **10.4 — Commit:** Anlamlı bir mesajla kaydet.
- [ ] **10.5 — Doğrula:** Tarayıcıda görev ekle, sayfayı yenile/kapat-aç → görevler **kalıcı** mı?

---

## 🧠 Ders Çıkar

1. Beceriyi tek tek kullanmak ile bir **zincir** halinde akıtmak arasındaki fark ne?
2. Bu akışta hangi adım beni en çok hatadan korur?
3. Bir özelliği "bitti" saymadan önce hangi adımları geçmiş olmalıyım?

---

<div align="center">

[⬅️ Faz 9](./faz-09-skills-ve-ozel-komutlar.md) · **Faz 10** · [Faz 11 ➡️](./faz-11-test-ve-kalite.md)

</div>
