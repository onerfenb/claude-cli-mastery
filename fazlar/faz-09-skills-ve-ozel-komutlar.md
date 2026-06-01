# 🧩 Faz 9 — Skills & Özel Komutlar

> **Hedef:** Hazır skill'leri tanımak ve **kendi özel slash komutunu** yaratmak. Skill / komut / agent arasındaki farkı netleştirmek.
>
> **Süre:** ~25 dk · **Ön koşul:** Faz 8 tamamlanmış olmalı.

---

## 📖 Öğren

### Üçlüyü ayırt et: Skill vs Komut vs Agent
| Kavram | Kim çağırır? | Ne işe yarar? |
|--------|--------------|---------------|
| **Skill** | **Claude** (otomatik, uygun olduğunda) | Belirli bir görev için derin, yeniden kullanılabilir bilgi/yetenek paketi |
| **Slash komutu** | **Sen** (`/komut` yazarak) | Sık yaptığın bir işi tek komuta indirgeyen hazır prompt şablonu |
| **Agent (subagent)** | **Claude** (delege ederek) | Ayrı bağlam penceresinde çalışan uzman alt-görev |

> Kabaca: **Skill** = "şunu nasıl yapacağını bilen kılavuz", **Komut** = "senin kestirmen", **Agent** = "uzman yardımcın".

### Özel slash komutu nasıl yaratılır?
Çok basit — bir **markdown dosyası**:
```text
.claude/commands/komut-adi.md     →  /komut-adi  olarak çağrılır
```
- **Dosya adı** = komutun adı (`yeni-faz.md` → `/yeni-faz`)
- **Dosya içeriği** = Claude'a verilecek talimat (prompt şablonu)
- **`$ARGUMENTS`** = komuta yazdığın ek metin buraya gelir

Kapsam (artık tanıdık):
| Konum | Geçerlilik |
|-------|------------|
| `<proje>/.claude/commands/` | Sadece o proje |
| `~/.claude/commands/` | Tüm projeler |

### Skill'ler
Makinende yüzlerce skill kurulu olabilir (`python-patterns`, `frontend-design`...). Bunlar, Claude'un belirli görevlerde başvurduğu derin bilgi paketleridir; sen tek tek çağırmazsın, Claude uygun olduğunda devreye sokar.

---

## 🧪 Uygula

- [ ] **9.1 — Özel komut yarat:** Projeye bir `.claude/commands/...md` ekle (örn. yeni faz iskeleti üreten bir komut).
- [ ] **9.2 — Test et:** O projede `claude`'u başlat, `/` yaz → komutun listede mi? Çalıştır.
- [ ] **9.3 — `$ARGUMENTS` dene:** Komuta ek metin vererek argümanın nasıl yerleştiğini gör.

---

## 🧠 Ders Çıkar

1. Skill, komut ve agent'ı kendi cümlemle nasıl ayırırım?
2. Hangi tekrarlı işimi bir özel komuta dönüştürürsem zaman kazanırım?
3. Komutu global mi proje kapsamında mı tanımlamalıyım — neye göre karar veririm?

---

<div align="center">

[⬅️ Faz 8](./faz-08-mcp-ve-genisletme.md) · **Faz 9** · [Faz 10 ➡️ (yakında)](#)

</div>
