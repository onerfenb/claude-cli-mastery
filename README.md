<div align="center">

# 🖤 Claude CLI Ustalık Yolculuğu

### Siyah ekrana hükmetmek için adım adım, uygulamalı bir müfredat

*Claude Code (CLI) komutlarıyla yazılım işlerini uçtan uca yapabilen bir uzmana dönüşme rehberi*

<br/>

![Seviye](https://img.shields.io/badge/Seviye-S%C4%B1f%C4%B1rdan%20Uzmana-000000?style=for-the-badge)
![Format](https://img.shields.io/badge/Format-Uygulamal%C4%B1%20%2F%20Interaktif-1f6feb?style=for-the-badge)
![Dil](https://img.shields.io/badge/Dil-T%C3%BCrk%C3%A7e-e30a17?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-2ea043?style=for-the-badge)
![Lisans](https://img.shields.io/badge/Lisans-MIT-8957e5?style=for-the-badge)

</div>

---

## 🎯 Bu Repo Nedir?

Bu repo, **Claude Code (terminal/CLI aracı)** öğrenmek için tasarlanmış, **deneye-deneye** ilerleyen bir müfredattır. Amaç; Claude'un masaüstü/web uygulamasındaki "Code" bölümü yerine, **doğrudan terminaldeki `claude` komutuyla** aynı işleri — hatta daha fazlasını — yapabilen bir kullanıcı olmak.

> 💡 **Felsefe:** Okuyarak değil, **yaparak** öğrenilir. Her faz `Öğren → Uygula → Gözlemle → Ders Çıkar` döngüsüyle ilerler.

---

## 🗺️ Yol Haritası

Yolculuk **11 fazdan** oluşur. Her faz bir öncekinin üzerine inşa edilir. Tamamladıkça kutucukları işaretle:

| # | Faz | Ne Öğreneceğiz | Durum |
|---|-----|----------------|:-----:|
| 0 | **Hazırlık & Kurulum** | `claude` nasıl kurulur, başlatılır, oturum anatomisi | ✅ |
| 1 | **İlk Temas** | Promptlama, izin modları, `@` dosya referansı, kesme (Esc) | ✅ |
| 2 | **Slash Komutları** | `/help`, `/clear`, `/compact`, `/model`, `/cost`, `/init`... | ✅ |
| 3 | **Bağlam & Hafıza** | `CLAUDE.md`, `#` ile hafıza, bağlam penceresi yönetimi | ✅ |
| 4 | **Plan Modu & Düşünme** | Plan mode, extended thinking, güvenli otonom çalışma | ✅ |
| 5 | **Git ile Çalışmak** | Commit, branch, PR'ları Claude ile uçtan uca yürütmek | ✅ |
| 6 | **Subagent'lar** | Görev delegasyonu, paralel ajanlar, özel ajanlar | ✅ |
| 7 | **Hooks & Otomasyon** | `settings.json`, PreToolUse/PostToolUse/Stop kancaları | ✅ |
| 8 | **MCP & Genişletme** | Harici araç/servis bağlama (MCP sunucuları) | ✅ |
| 9 | **Skills & Özel Komutlar** | Kendi slash komutların, skill'ler, eklentiler | ✅ |
| 10 | **Usta Workflow** | Bir özelliği baştan sona sadece CLI ile teslim etmek | ✅ |
| 11 | **Test & Kalite** | TDD döngüsü, test piramidi, `tdd-guide` agent, coverage | ✅ |

---

## 🚀 Nasıl Kullanılır?

1. Bu repoyu klonla veya bir klasöre koy.
2. Terminalde `claude` komutunu çalıştırarak Claude Code'u başlat.
3. Sırasıyla [`fazlar/`](./fazlar/) klasöründeki dosyaları aç.
4. Her fazın **"🧪 Uygula"** bölümündeki egzersizleri **kendin yazarak** dene.
5. Faz bitince [`ders-notlari/lessons-learned.md`](./ders-notlari/lessons-learned.md) dosyasına o fazdan çıkardığın dersleri ekle.

> ⚠️ **Altın kural:** Bir egzersizi okuyup geçme. Mutlaka kendin yaz, sonucu gözlemle, sonra devam et. Kas hafızası ancak böyle oluşur.

---

## 📂 Klasör Yapısı

```text
claude-cli-ustalik/
├── README.md                      # Bu dosya — kapak, yol haritası, kullanım
├── fazlar/                        # Faz faz müfredat içeriği + egzersizler
│   └── faz-01-ilk-temas.md
├── ders-notlari/
│   └── lessons-learned.md         # Her fazdan sonra dolacak ders defteri
└── pratik/                        # Üzerinde çalıştığımız oyuncak proje (sandbox)
    └── (faz ilerledikçe oluşacak)
```

---

## 🧪 Pratik Proje: "Kişisel Mini Pano"

Tüm CLI yeteneklerini **tek dosyalık, tarayıcıda açılan** küçük bir kişisel pano (HTML/CSS/JS) üzerinde deneyeceğiz. Kurulum gerektirmez, Windows'ta çift tıkla açılır. Proje basit; **asıl öğrendiğimiz şey projenin kendisi değil, onu Claude CLI ile nasıl inşa ettiğimiz.**

---

<div align="center">

### ⭐ Hazırsan [Faz 1 ile başla →](./fazlar/faz-01-ilk-temas.md)

<sub>Bu müfredat, Claude Code ile interaktif olarak hazırlanmıştır.</sub>

<br/>

📜 **Lisans:** [MIT](./LICENSE) — özgürce kullan, çatalla, paylaş.
Faydalı bulduysan ⭐ vermeyi unutma!

</div>
