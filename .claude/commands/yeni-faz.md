---
description: Müfredata yeni bir faz dosyası iskeleti oluşturur
---

Bu müfredat projesine yeni bir faz dosyası oluştur.

Kullanıcının verdiği bilgi: **$ARGUMENTS**
(Beklenen format: "<faz numarası> <faz başlığı>", örn: "11 Dağıtım ve Paylaşım")

Görevin:
1. `fazlar/faz-<iki-haneli-numara>-<kebab-baslik>.md` adında yeni bir dosya oluştur.
2. Mevcut faz dosyalarının (örn. `fazlar/faz-01-ilk-temas.md`) **formatını ve tonunu** birebir takip et:
   - Üstte hedef + süre + ön koşul içeren bir blockquote
   - `## 📖 Öğren` bölümü (kavramlar, tablolar, kod blokları)
   - `## 🧪 Uygula` bölümü (numaralı, işaretlenebilir egzersizler)
   - `## 🧠 Ders Çıkar` bölümü (3 düşündürücü soru)
   - Altta önceki/sonraki faz navigasyonu
3. Tüm içerik **Türkçe** olsun ve UX açısından güçlü (emoji, tablo, kod bloğu) olsun.
4. Dosyayı oluşturduktan sonra `README.md`'deki yol haritası tablosuna da yeni faz satırını eklemeyi öner.

Kullanıcıya hangi dosyayı oluşturduğunu kısa bir özetle bildir.
