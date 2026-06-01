// Mini Pano'nun ÇEKİRDEK görev mantığı — DOM'dan bağımsız, saf (pure) fonksiyonlar.
// DOM'a bağlı olmadıkları için kolayca test edilebilirler (Faz 11 dersi).
// Tüm fonksiyonlar IMMUTABLE: mevcut diziyi değiştirmez, YENİ dizi döndürür.

// Listeye görev ekler. Boş/yalnızca-boşluk metni reddeder. Yeni dizi döndürür.
function gorevEkle(gorevler, metin) {
  const temiz = metin.trim();          // baştaki/sondaki boşlukları temizle
  if (temiz === "") return gorevler;   // boş görev → liste değişmez
  return [...gorevler, temiz];         // yeni dizi (orijinali bozmadan)
}

// Verilen index'teki görevi çıkarır. Yeni dizi döndürür.
function gorevSil(gorevler, index) {
  return gorevler.filter((_, i) => i !== index);
}

// Hem Node (testler için) hem de tarayıcı için dışa aktar
if (typeof module !== "undefined" && module.exports) {
  module.exports = { gorevEkle, gorevSil };
}
