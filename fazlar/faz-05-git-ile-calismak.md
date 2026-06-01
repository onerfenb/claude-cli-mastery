# 🌿 Faz 5 — Git ile Çalışmak

> **Hedef:** Projeyi bir Git deposuna çevirmek, anlamlı commit'ler atmak, geçmişi okumak ve GitHub'a yüklemeye hazır hale gelmek — hepsini Claude CLI ile.
>
> **Süre:** ~35 dk · **Ön koşul:** Faz 4 tamamlanmış olmalı. Git kurulu olmalı.

---

## 📖 Öğren

### Git nedir, neden?
Git, projenin her halini kaydeden bir **zaman makinesidir**. Her "kayıt noktası"na **commit** denir. Sayesinde:
- Geçmişe dönebilir, neyin ne zaman değiştiğini görebilirsin.
- Başkalarıyla (GitHub üzerinden) güvenle paylaşabilirsin.

### Temel kavramlar
| Kavram | Anlamı |
|--------|--------|
| **repository (repo)** | Git'in takip ettiği proje klasörü |
| **commit** | Bir kayıt noktası (mesajıyla birlikte) |
| **staging** | Commit'e dahil edilecek değişikliklerin seçildiği ara alan |
| **branch (dal)** | Paralel geliştirme hattı (`main` ana daldır) |
| **remote** | Uzaktaki kopya (örn. GitHub) |
| **push / pull** | Uzağa gönder / uzaktan çek |

### Claude ile Git
Git komutlarını ezberlemene gerek yok — Claude'a **niyetini** söylersin:
- *"Bu projeyi bir git deposu yap."* → `git init`
- *"Tüm değişiklikleri anlamlı bir mesajla commit et."* → `git add` + `git commit`
- *"Son 5 commit'i göster."* → `git log`

### Commit mesajı disiplini (Conventional Commits)
```text
<tip>: <kısa açıklama>

feat: görev ekleme özelliği eklendi
fix: boş görev eklenmesi engellendi
docs: README yol haritası güncellendi
```
Tipler: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `ci`.

---

## 🧪 Uygula

- [ ] **5.1 — Git var mı?** Claude'a *"git kurulu mu, sürümü ne?"* diye sor.
- [ ] **5.2 — Depo başlat:** *"claude-cli-ustalik klasörünü bir git deposu yap."* → `git init`
- [ ] **5.3 — İlk durum:** *"git durumunu göster."* → hangi dosyalar takip edilmiyor (untracked)?
- [ ] **5.4 — İlk commit:** *"Tüm dosyaları anlamlı bir commit mesajıyla kaydet."* → ilk kayıt noktan!
- [ ] **5.5 — Geçmişi gör:** *"commit geçmişini göster."* → `git log`
- [ ] **5.6 — Küçük değişiklik + ikinci commit:** Bir dosyada ufak bir değişiklik yaptır, sonra ayrı bir commit at. → İki kayıt noktan oldu.
- [ ] **5.7 — (Opsiyonel) GitHub'a push:** GitHub hesabın hazırsa, repoyu uzağa gönder.

---

## 🧠 Ders Çıkar

1. Commit'i "kaydet" tuşundan farklı kılan ne? (Mesaj + geçmiş + geri dönebilme)
2. İyi bir commit mesajı neden önemli? (Gelecekteki sen ve ekip için)
3. Claude'a git işini yaptırırken, ne zaman ben kontrol etmeliyim? (Commit öncesi `git status`/`diff`)

---

<div align="center">

[⬅️ Faz 4](./faz-04-plan-modu-ve-dusunme.md) · **Faz 5** · [Faz 6 ➡️ (yakında)](#)

</div>
