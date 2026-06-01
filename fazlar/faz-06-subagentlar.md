# 🤖 Faz 6 — Subagent'lar (Görev Delegasyonu)

> **Hedef:** Karmaşık işleri uzman alt-ajanlara (subagent) devretmeyi, birden fazla ajanı paralel çalıştırmayı ve doğru ajanı seçmeyi öğrenmek.
>
> **Süre:** ~30 dk · **Ön koşul:** Faz 5 tamamlanmış olmalı.

---

## 📖 Öğren

### Subagent nedir?
Bir **subagent**, ana Claude'un bir alt-görevi devrettiği, **kendi bağlam penceresine sahip** ayrı bir Claude örneğidir. Uzmanlaşmış bir kafa gibi düşün:
- `code-reviewer` → kod kalitesi
- `security-reviewer` → güvenlik açıkları
- `planner` → uygulama planı
- `a11y-architect` → erişilebilirlik (accessibility)
- `architect` → sistem tasarımı

### Neden işe yarar?
1. **Uzmanlık:** Her ajan kendi alanına odaklı bir talimat setiyle çalışır.
2. **Temiz bağlam:** Alt-görev, ana sohbeti kirletmeden kendi penceresinde yürür; sadece **sonuç** geri döner.
3. **Paralellik:** Birbirinden bağımsız işler **aynı anda** çalışabilir → zaman tasarrufu.

### Paralel vs Sıralı
```text
SIRALI:   Ajan1 ──► Ajan2 ──► Ajan3      (toplam = 1+2+3)
PARALEL:  Ajan1 ┐
          Ajan2 ┼──► hepsi aynı anda     (toplam = en yavaş olan)
          Ajan3 ┘
```
> Kural: İşler **birbirinden bağımsızsa** paralel çalıştır. Biri diğerinin çıktısına muhtaçsa sıralı git.

### Doğru ajanı seçmek
| Durum | Ajan |
|-------|------|
| Kod yazıldı/değişti | `code-reviewer` |
| Güvenlik hassas kod | `security-reviewer` |
| Karmaşık yeni özellik | `planner` |
| Mimari karar | `architect` |
| Web erişilebilirliği | `a11y-architect` |

---

## 🧪 Uygula

- [ ] **6.1 — Tek ajan:** Claude'a *"Mini Pano kodunu bir code-reviewer ajanına incelet."* de. → Ne tür geri bildirim geldi?
- [ ] **6.2 — Paralel ajanlar:** *"Kodu aynı anda hem kalite hem erişilebilirlik açısından iki ajanla incelet."* → İkisi paralel mi çalıştı?
- [ ] **6.3 — Sonucu uygula:** Ajanların önerilerinden mantıklı bulduklarını koda uygulat.
- [ ] **6.4 — Gözlem:** Ajan çalışırken ana sohbet ne kadar "kirlendi"? Sadece özet mi döndü?

---

## 🧠 Ders Çıkar

1. Bir işi neden ana sohbette değil de ayrı bir ajana devrederim?
2. Paralel çalıştırmanın faydası ne zaman ortaya çıkar?
3. Ajan "her şeyi" görür mü, yoksa ona ne verirsem onu mu? (Bağlam izolasyonu)

---

<div align="center">

[⬅️ Faz 5](./faz-05-git-ile-calismak.md) · **Faz 6** · [Faz 7 ➡️ (yakında)](#)

</div>
