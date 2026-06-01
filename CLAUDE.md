# CLAUDE.md

Bu dosya, bu repoda çalışan Claude Code (veya başka bir AI asistanı) için projeye özel talimatları içerir. Her oturumda otomatik okunur.

## Proje Nedir?

Bu repo, **Claude Code (CLI) öğrenmek için uygulamalı/interaktif bir müfredattır.** Amaç; kullanıcıyı sıfırdan başlayıp terminaldeki `claude` komutuyla yazılım işlerini uçtan uca yapabilen bir uzmana dönüştürmek.

## Yapı

- `README.md` — Kapak, 10 fazlık yol haritası, kullanım kılavuzu (GitHub'da yayınlanacak ana doküman).
- `fazlar/` — Faz faz müfredat içeriği. Her dosya: `Öğren → Uygula → Ders Çıkar` yapısında.
- `ders-notlari/lessons-learned.md` — Her faz bitiminde doldurulan ders defteri.
- `pratik/` — Üzerinde alıştırma yapılan oyuncak sandbox proje ("Kişisel Mini Pano", tek dosyalık HTML/CSS/JS, kurulumsuz).

## Çalışma Kuralları

- **Dil:** Tüm içerik, açıklamalar ve dokümanlar **Türkçe** olmalı.
- **UX/UI:** Dokümanlar GitHub'da yayınlanacağı için görsel olarak güçlü olmalı (badge, tablo, emoji, görsel yol haritası, kod blokları).
- **Pedagoji:** Egzersizleri kullanıcı kendi yazarak yapar; asistan yapmaz, rehberlik eder ve sonucu birlikte gözlemler.
- **Tutarlılık:** Yeni faz eklerken mevcut faz dosyalarının formatını ve ton'unu koru.
- **İlerleme:** Bir faz bitince `README.md` yol haritasındaki durumu ✅ yap ve `lessons-learned.md`'ye dersleri ekle.

## Pratik Projeyi Çalıştırma

`pratik/index.html` dosyası bir tarayıcıda çift tıklanarak açılır — derleme/kurulum gerektirmez.
