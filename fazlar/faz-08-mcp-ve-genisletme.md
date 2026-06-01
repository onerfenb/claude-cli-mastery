# 🔌 Faz 8 — MCP & Genişletme

> **Hedef:** MCP (Model Context Protocol) ile Claude'u dış sistemlere (veritabanı, SAP, dokümanlar, web...) bağlamayı anlamak; `/mcp` ile durumu görmek; eklenti (plugin) kavramını kavramak.
>
> **Süre:** ~25 dk · **Ön koşul:** Faz 7 tamamlanmış olmalı.

---

## 📖 Öğren

### MCP nedir?
**Model Context Protocol**, Claude'un dış araç ve servislerle konuşması için ortak bir "dil"dir. Her **MCP sunucusu**, Claude'a yeni yetenekler (tool) kazandırır:

```text
   Claude  ◄──MCP──►  Supabase   (veritabanı sorgula)
           ◄──MCP──►  SAP ABAP    (ABAP nesnesi oku/yaz)
           ◄──MCP──►  Google Drive (dosya getir)
           ◄──MCP──►  ...her şey
```

> Yani MCP olmadan Claude izole bir sohbet kutusudur; MCP ile **sistemlerinle konuşabilen** bir asistana dönüşür.

### Kapsam (Faz 8 hatırlatma)
| Kapsam | Konum |
|--------|-------|
| Global (tüm projeler) | `~/.claude/settings.json` → `mcpServers` |
| Proje (paylaşılan) | proje kökünde `.mcp.json` |
| Proje (yerel) | `<proje>/.claude/settings.local.json` |

### Faydalı komutlar
- **`/mcp`** → bağlı MCP sunucularını ve bağlantı durumlarını gösterir
- `claude mcp add --scope user|project|local ...` → yeni sunucu ekler

### Eklentiler (Plugins)
Bir **plugin**, hazır paket halinde gelen MCP + komut + skill + agent topluluğudur. `settings.json`'daki `enabledPlugins` ile açılır (örn. `cds-mcp`, `ui5`).

### 🔐 Güvenlik
MCP sunucuları token/şifre isteyebilir. Bunları **asla** paylaşılan `.mcp.json`'a düz metin yazma → ortam değişkeninden oku. (Faz 7 dersiyle aynı.)

---

## 🧪 Uygula

- [ ] **8.1 — Bağlı sunucular:** Terminalde `/mcp` yaz → hangi MCP sunucuları bağlı, durumları ne?
- [ ] **8.2 — Bir MCP aracı çalıştır:** Claude'a güvenli, salt-okunur bir MCP işi yaptır (örn. bir dokümantasyon araması).
- [ ] **8.3 — Eklentileri gör:** `settings.json`'daki `enabledPlugins`'i incele → hangi eklentiler açık?

---

## 🧠 Ders Çıkar

1. MCP olmadan Claude neyi yapamaz? MCP ile ne kazanır?
2. Bir MCP aracı (tool) ile normal bir slash komutu arasındaki fark ne?
3. MCP sırlarını güvenli tutmak neden Faz 7 ile aynı disiplini ister?

---

<div align="center">

[⬅️ Faz 7](./faz-07-hooks-ve-otomasyon.md) · **Faz 8** · [Faz 9 ➡️ (yakında)](#)

</div>
