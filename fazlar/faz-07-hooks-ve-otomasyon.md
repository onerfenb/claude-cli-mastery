# 🪝 Faz 7 — Hooks & Otomasyon

> **Hedef:** `settings.json` dosyasını ve **hook (kanca)** sistemini anlamak; belirli anlarda otomatik çalışan komutlarla Claude'u kendi kurallarına göre davranır hale getirmek.
>
> **Süre:** ~30 dk · **Ön koşul:** Faz 6 tamamlanmış olmalı.

---

## 📖 Öğren

### `settings.json` — `/config`'in arkasındaki dosya
`/config` ekranında gördüğün ayarların gerçekte yazıldığı dosya budur. İki seviyesi vardır:

| Seviye | Konum | Kapsam |
|--------|-------|--------|
| **Kullanıcı (global)** | `~/.claude/settings.json` | Tüm projeler |
| **Proje** | `<proje>/.claude/settings.json` | Sadece o proje |

> Proje ayarları, global ayarların üzerine yazar (daha özel olan kazanır).

### Hook (kanca) nedir?
Belirli bir **olay** gerçekleştiğinde **otomatik çalışan bir komut**. Üç ana tip:

| Tip | Ne zaman çalışır? | Tipik kullanım |
|-----|-------------------|----------------|
| **PreToolUse** | Bir araç **kullanılmadan önce** | Riskli işlemi engelle/doğrula |
| **PostToolUse** | Bir araç **kullanıldıktan sonra** | Otomatik format, lint, test |
| **Stop** | Oturum **bittiğinde** | Son kontrol, build doğrulama |

### Örnek hook yapısı (`settings.json` içinde)
```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "echo [hook] bir dosya duzenlendi >> hook-gunlugu.txt"
          }
        ]
      }
    ]
  }
}
```
- `matcher` → hangi araçlarda tetiklensin (örn. `Write`, `Edit`, `Bash`)
- **`hooks`** → matcher eşleşince çalışacak işlerin **dizisi** (dikkat: `command`'ı doğrudan değil, bu dizinin içine koyarsın!)
- `type: "command"` + `command` → çalıştırılacak komut

> ⚠️ **Sık yapılan hata:** `matcher` ile aynı seviyede doğrudan `command` yazmak şema hatası verir
> (`hooks: Expected array, but received undefined`). `command` mutlaka iç **`hooks` dizisinin** içinde, `type: "command"` ile birlikte olmalı. Aracın hata mesajı doğru formatı söyler — ona güven.

### ⚠️ Güvenlik
Hook'lar gerçek komut çalıştırır. Kötü bir hook zarar verebilir. Kurallar:
- Sadece **güvendiğin**, **yerel** komutları kullan
- Uzaktan indirip çalıştıran tek seferlik komutlardan kaçın
- Önce küçük ve zararsız bir hook'la dene

---

## 🧪 Uygula

- [ ] **7.1 — Gerçek ayarları gör:** Claude'a *"global ve proje settings.json'da ne var?"* diye sordur. (read-only)
- [ ] **7.2 — Güvenli hook kur:** Proje-yerel bir `settings.json`'a zararsız bir **PostToolUse** hook'u ekle.
- [ ] **7.3 — Tetikle:** Bir dosya düzenlet → hook çalıştı mı, gözlemle.
- [ ] **7.4 — Kaldır/koru:** Hook'u istersen kaldır ya da projede tut.

---

## 🧠 Ders Çıkar

1. `settings.json` ile `#` hafıza/`CLAUDE.md` arasındaki fark ne? (Ayar/davranış vs bilgi)
2. Hangi tekrarlı işimi bir hook'la otomatikleştirebilirim?
3. Hook neden dikkatli kurulmalı?

---

<div align="center">

[⬅️ Faz 6](./faz-06-subagentlar.md) · **Faz 7** · [Faz 8 ➡️ (yakında)](#)

</div>
