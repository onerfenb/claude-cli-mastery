# 📓 Lessons Learned — Ders Defteri

> Her fazdan sonra, o fazda **gerçekten** öğrendiğin/şaşırdığın/işine yarayan şeyleri buraya yaz.
> Bu defter, yolculuğun sonunda en değerli çıktın olacak.

---

## 🎬 Faz 1 — İlk Temas

> ✅ Tamamlandı · `index.html` oluşturuldu, düzenlendi, kesme refleksi denendi.

**Öğrendiklerim**
- Claude Code bir **REPL**'dir; ben yazarım, Claude **araçlar** (Write/Edit/komut) kullanarak iş yapar. Durum bilgisi ekranın **en altındaki satırda** durur.
- İyi prompt = **net niyet + bağlam**. "Dosya yap" değil, "şu klasörde şu içerikle şu dosyayı oluştur".
- **İzin modları (`Shift+Tab`):** normal → accept edits → plan mode → auto mode. Mod sayısı/isimleri **sürüme göre değişebilir**, bu yüzden ezber değil durum satırına bakmak doğru.
- **`Write` vs `Edit`:** olmayan dosya = `Write` (sıfırdan), olan dosyada küçük değişiklik = `Edit` (sadece hedef satır). Edit daha hızlı ve güvenli.
- **`@` referansı:** dosya adını yazınca açılan listeden seçince Claude doğru dosyaya kilitlenir — büyük projelerde hayat kurtarır.
- **`Esc`:** Claude'u anında durdurur — yanlış yöne gidince "fren". Reflekse dönüşmesi gerek.

**Beni şaşırtan / fark ettiğim şey**
- Claude isteği körü körüne değil **amaca göre** yorumluyor: "sadece h1" dediğimde gerekli HTML iskeletini yine de ekledi, çünkü dosyanın çalışması için gerekliydi.
- Sürümümde **4 mod** vardı (auto mode dahil) — dokümanlardaki 3 değil.

**En çok işime yarayan kısayol/komut**
- `Shift+Tab` (mod değiştirme) ve `Esc` (kesme).

**Bir daha yaparsam farklı yapacağım şey**
- Gerçekten ham/iskeletsiz çıktı istiyorsam bunu açıkça söylemeliyim ("HTML iskeleti olmasın").

---

## ⌨️ Faz 2 — Slash Komutları

> ✅ Tamamlandı · `/help`, `/cost`, `/model`, `/config` denendi; `/clear` vs `/compact` kavramı öğrenildi.

**Öğrendiklerim**
- Slash komutları **modele değil, terminal istemcisine** gider. Bu yüzden çoğunu bana yazmam, kendi terminalimde çalıştırırım.
- `/help` → tüm komut & kısayol referansı (ezberlemeye gerek yok, hep orada).
- `/cost` → oturumdaki token/maliyet dökümü; bütçe takibi için.
- `/model` → Opus/Sonnet/Haiku arası tek tuşla geçiş (derinlik vs hız/maliyet dengesi).
- `/config` → kalıcı davranış ayarlarının yeri; çoğu ayar şimdilik yabancı, Faz 7'de `settings.json` ile netleşecek.
- **`/clear` vs `/compact`:** clear = bağlamı tamamen siler (yeni/alakasız iş); compact = özetler ama bağlamı korur (aynı işe devam, oturum şiştiğinde).

**Beni şaşırtan / fark ettiğim şey**
- `/config`'te ayarların çoğunun ne işe yaradığını bilmemek normalmiş; bağlamıyla öğrenilecek.

**En çok işime yarayacak 3 komut**
- `/help`, `/cost`, `/compact`.

---

## 🧠 Faz 3 — Bağlam & Hafıza

> ✅ Tamamlandı · Repoya `CLAUDE.md` üretildi, `#` ile kişisel hafıza eklendi, hafıza sistemi keşfedildi.

**Öğrendiklerim**
- **`CLAUDE.md`** projenin köküne konur ve her oturumda otomatik okunur — projenin Claude'a özel "kullanım kılavuzu". `/init` bunu otomatik üretir.
- **`#`** ile yazılan not **kalıcı hafızaya** kaydedilir; gelecek oturumlarda hatırlanır. (Örn: "kod örneklerinde hep yorum isterim" → bir daha söylemeye gerek yok.)
- Hafızanın katmanları var: **proje hafızası** (sadece bu proje) ve **kullanıcı hafızası** (tüm projeler).
- **Bağlam penceresi (context window):** Claude'un aynı anda akılda tutabildiği metin; dolunca eskiler özetlenir. "Claude unuttu" durumunun sebebi genelde budur.

**Beni şaşırtan / fark ettiğim şey**
- Hafıza sistemi arka planda zaten çalışıyormuş; Türkçe tercihim ve müfredat projesi en baştan kaydedilmiş. Yeni oturumda kaldığım yeri bu yüzden hatırlıyor.

**Kalıcı vs geçici bilgi**
- Kalıcı → `CLAUDE.md` / `#` hafıza. Geçici → sohbet (bağlam penceresi, kaybolabilir).

---

## 🧭 Faz 4 — Plan Modu & Düşünme

> ✅ Tamamlandı · Plan modunda Mini Pano'ya görev ekleme özelliği eklendi (ilk gerçek özellik).

**Öğrendiklerim**
- **Plan modu** akışı: plan moduna geç → işi anlat → Claude **plan sunar** (dosyaya dokunmadan) → onayla → uygula. Yanlış yönü kod yazılmadan yakalama imkanı.
- Plan, Claude'un neyi **yapacağını** *ve* neyi bilerek **yapmayacağını** (YAGNI) önceden gösterir; müdahale planda ucuz, kodda pahalı.
- Onay `ExitPlanMode` ile gelir; plan ayrı bir plan dosyasına yazılır.
- **Extended thinking:** zor işlerde "adım adım düşün" demek kaliteyi artırır; basit işlerde gereksiz.
- Hafıza otomatik devreye girdi: "kod örneklerinde yorum isterim" tercihi sayesinde üretilen kod baştan yorumluydu — tekrar istemeye gerek kalmadı.

**Beni şaşırtan / fark ettiğim şey**
- Plan modunda Claude gerçekten hiçbir dosyaya dokunmuyor; sadece okuyup planlıyor. Kontrol tamamen bende.

**Ne zaman plan modu?**
- Büyük/riskli/çok dosyalı işler, mimari kararlar. Küçük net işlerde gerekmez.

---

## 🌿 Faz 5 — Git ile Çalışmak

> ✅ Tamamlandı · Repo başlatıldı (`git init`), `main` dalına ilk commit atıldı.

**Öğrendiklerim**
- Git komutlarını ezberlemek yerine Claude'a **niyet** söylenir: "depo yap", "commit et", "geçmişi göster".
- Akış: değişiklik → `git add` (sahneye al) → `git commit` (mesajla kaydet) → `git push` (GitHub'a gönder).
- `git status` → "ne değişti, ne sahnede?"; `git log` → tarih defteri. **Commit öncesi durumu görmek** ustalık refleksidir.
- **`master` → `main`:** modern/GitHub varsayılanı `main`. Yeni depoyu ona çevirdik.
- **Commit atomiktir:** reddedince/kesilince yarım kalmaz — ya tamamen olur ya hiç olmaz.
- **Conventional Commits:** `feat:`, `fix:`, `docs:`, `chore:`... mesaja anlam katar.
- Windows'taki **LF/CRLF uyarıları** zararsız (satır sonu dönüşümü).

**Beni şaşırtan / fark ettiğim şey**
- Bir tool çağrısını yanlışlıkla reddetmek tehlikeli değil; işlem hiç başlamıyor, depo kirlenmiyor. Sahnedeki dosyalar bekliyordu, tek komutla devam ettik.

**Ne zaman ben kontrol etmeliyim?**
- Commit/push öncesi `git status` ve gerekiyorsa `git diff` ile neyin gittiğini doğrulamak.

---

## 🤖 Faz 6 — Subagent'lar

> ✅ Tamamlandı · Mini Pano kodu, code-reviewer + a11y-architect ajanlarıyla PARALEL incelendi; öneriler uygulandı.

**Öğrendiklerim**
- **Subagent** = ana Claude'un bir alt-görevi devrettiği, **kendi ayrı bağlam penceresine** sahip uzman bir örnek. Sadece **özet/sonuç** geri döner; ana sohbet şişmez (bağlam izolasyonu).
- **Paralel çalışma:** bağımsız işler aynı anda çalışır → süre = en yavaş ajan kadar. İki uzmana aynı anda inceletmek bunun örneğiydi.
- Ajanlar **`/` ile çağrılmaz!** Üç tetik yolu: (1) niyet belirtmek ("şunu incelet"), (2) global kuralların proaktif tetiklemesi (ECC), (3) opsiyonel slash kestirmeleri (`/code-review` vb.). En yaygını niyet belirtmek; doğru ajanı Claude seçer.
- Gerçek bulgular yakaladık: DOM'dan sayım yerine sayaç, `<form>`+`<label>`, `aria-label`, `aria-live`, focus halkaları, kontrast, hedef boyutu, `prefers-reduced-motion`.

**Beni şaşırtan / fark ettiğim şey**
- **`aria-live` ses çıkarmaz** — o, ekran okuyucular (Narrator/NVDA) içindir. Normal kullanıcı ses duymaz; görme engelli kullanıcı için değişiklikler sesli okunur. (Win+Ctrl+Enter ile Narrator açıp test edilebilir.)
- Kod görsel olarak neredeyse aynı kaldı ama "kapağın altında" çok daha sağlam/erişilebilir oldu — görünmeyen kalite.

**Ne zaman ajan kullanırım?**
- Kod inceleme, güvenlik, planlama, erişilebilirlik gibi uzmanlık + odak gerektiren işlerde; özellikle bağımsız parçalar varsa paralel.

---

## 🪝 Faz 7 — Hooks & Otomasyon

> ✅ Tamamlandı · `settings.json` yapısı incelendi, repoya güvenli bir demo hook (PostToolUse) eklendi.

**Öğrendiklerim**
- **`settings.json`** = `/config`'in arkasındaki dosya. İki seviye: global (`~/.claude/`) ve proje (`<proje>/.claude/`). Proje, global'i ezer.
- **`settings.local.json`** → `permissions.allow` listesi: "şu komutlara hep izin ver" (izin modunun kalıcı, ince ayarlı hali).
- **Hook** = bir olayda otomatik çalışan komut. Tipler: **PreToolUse** (önce/engelle), **PostToolUse** (sonra/format-lint), **Stop** (oturum sonu). `matcher` + `command` ile tanımlanır.
- **Hook'lar neden çalışmaz? (2 altın sebep):** (1) Claude **başlatıldığı dizinin** `.claude/settings.json`'ını okur — yanlış klasördeyse görmez. (2) Hook'lar **oturum başında** yüklenir — değişiklik için yeniden başlatmak gerekir.
- Hook'lar gerçek komut çalıştırır → **güvenli/yerel** komutlarla, küçük başlayarak kurulur.

**Beni şaşırtan / fark ettiğim şey**
- Gerçek bir güvenlik bulgusu: global `settings.json`'da plaintext sırlar (Supabase token, SAP şifresi) ve kapalı TLS doğrulaması vardı. **Ders:** ayar dosyalarına asla düz metin sır yazma; ortam değişkeni/secret manager kullan, sızanı rotate et.
- **Hook şema tuzağı (canlı yaşandı):** `matcher` ile aynı seviyede doğrudan `command` yazmak hata verir (`hooks: Expected array`). Doğrusu: `matcher` + iç **`hooks` dizisi** + `{ "type": "command", "command": "..." }`. **Ders:** örnekler bile eksik olabilir; **aracın hata mesajı en güvenilir kaynaktır.**

**Hangi tekrarlı işi otomatikleştirebilirim?**
- Düzenleme sonrası otomatik format/lint (PostToolUse), büyük dosya yazımını engelleme (PreToolUse), oturum sonu build kontrolü (Stop).

---

## 🔌 Faz 8 — MCP & Genişletme

> ✅ Tamamlandı · Canlı MCP demo (Supabase docs araması) yapıldı, `/mcp` ile gerçek kurulum incelendi.

**Öğrendiklerim**
- **MCP (Model Context Protocol):** Claude'u dış sistemlere (veritabanı, SAP, Drive, web...) bağlayan ortak dil. Her MCP sunucusu yeni **araçlar (tool)** kazandırır.
- **MCP aracı vs slash komutu:** slash komutu yerel/istemcide; MCP aracı dış sisteme uzanıp gerçek veri getirir.
- **`/mcp` panosu:** sunucuları kaynağa göre gruplar — **User** (`.claude.json`), **claude.ai** (bulut bağlantıları), **Built-in/plugin**. Her birinin bağlantı durumu (connected / needs authentication) ve araç sayısı görünür.
- Benim kurulumda: SAP ABAP (165 tool!), claude.ai Supabase (29), ui5 (10), cds (2) bağlı; Gmail/Calendar/Drive yetkilendirme bekliyor.
- **Kapsam (Faz 3/7 ile tutarlı):** MCP global (`~/.claude`), proje paylaşılan (`.mcp.json`) veya proje yerel olabilir.

**Beni şaşırtan / fark ettiğim şey**
- Tek bir MCP sunucusunun (SAP ABAP) **165 araç** kazandırması — Claude'un yetenekleri eklentilerle katlanıyor.
- **OAuth vs plaintext:** "needs authentication" aslında güvenli giriş (OAuth) demek; Faz 7'deki plaintext şifreden çok daha doğru yöntem.

---

## 🎁 Bonus — Gerçek Dünya: MCP Toparlama & Güvenlik

> Müfredatın planlı parçası değildi; gerçek kurulumu incelerken çıkan, **en değerli derslerden biri.**

**Olay**
- Global `settings.json` ve `.claude.json` incelenirken aynı MCP sunucusunun (SAP ABAP) **birden fazla, dağınık** tanımı bulundu; bir kopyada **düz metin (plaintext) sırlar** vardı (DB token + SAP şifresi + kapalı TLS).

**Yapılan (sırayla)**
1. **Yedek al** → her değişiklikten önce `.bak` kopyası (geri dönülebilirlik).
2. **Temizle** → atıl + sır içeren kopyayı `settings.json`'dan kaldır.
3. **Rotate** → açığa çıkmış token/şifreyi ilgili panellerden yenile (sadece hesap sahibi yapabilir).
4. **Etki taraması** → eski sırrın başka nerede geçtiğini ara (env, CLI deposu, projeler); açık kalan yok mu doğrula.
5. **Doğru kapsama taşı** → `claude mcp remove --scope user` + `claude mcp add --scope local` ile global'den tek projeye indir.

**Kalıcı dersler**
- **`.claude.json` ≠ `settings.json`:** ilki uygulamanın iç state/geçmiş deposu (elle kurcalama), ikincisi senin düzenlediğin bildirimsel ayarlar.
- **Sırrı config'e değil, ortam değişkenine / `.env`'e koy;** paylaşılan dosyalara (`.mcp.json`, git) asla düz metin yazma.
- **Aracı kullandığın yere yaklaştır:** ağır/hassas/tek-projelik MCP global değil, **proje kapsamında** olmalı (`--scope local`).
- **Rotate tek başına yetmez:** sil + rotate + "nerede kullanılıyordu?" taraması bir bütündür.
- **OAuth > plaintext:** `needs authentication` (OAuth) yöntemi, koda şifre gömmekten her zaman daha güvenli.
- **CLI > elle JSON:** `claude mcp add/remove/list` ile yapılan değişiklik güvenli ve geri alınabilir.

---

## 🧩 Faz 9 — Skills & Özel Komutlar

> ✅ Tamamlandı · İlk özel slash komutu `/yeni-faz` yaratıldı (`$ARGUMENTS` ile).

**Öğrendiklerim**
- **Skill vs Komut vs Agent:** Skill = Claude'un otomatik başvurduğu bilgi paketi; Komut = senin `/` ile çağırdığın hazır prompt şablonu; Agent = Claude'un delege ettiği uzman alt-görev.
- **Özel komut = markdown dosyası:** `.claude/commands/ad.md` → `/ad`. Dosya adı = komut adı, içerik = talimat şablonu.
- **`$ARGUMENTS`** → komuta yazdığın ek metin şablonda o yere geçer.
- **Kapsam:** proje (`<proje>/.claude/commands/`) veya global (`~/.claude/commands/`). Komutlar da hook'lar gibi **başlatma dizininden** yüklenir → başka dizinde görünmez.

**Beni şaşırtan / fark ettiğim şey**
- Kendi komutunu yaratmak sadece bir markdown dosyası yazmak kadar basitmiş; tekrarlı her iş (`/deploy`, `/rapor`...) tek komuta indirgenebilir.

**Hangi işimi komuta dönüştürürüm?**
- Sık tekrarlanan, şablonlaşmış işler (rapor üretme, iskelet oluşturma, standart kontrol listeleri).

---

## 📐 Referans — Hook / Skill / Agent / Komut

> Dört genişletme aracının özeti. Hepsi temelde **bir dosyadır**; CLI ustalığı bu dosyaları yazabilmektir.

### Karşılaştırma
| | Nedir | Tetiklenme | Nerede tanımlanır |
|---|-------|-----------|-------------------|
| 🪝 **Hook** | Olayda çalışan komut | **Otomatik** (olay) | `settings.json` → `hooks` |
| 🧩 **Skill** | Bilgi/talimat paketi | **Otomatik** (uygunluk) | `skills/<ad>/SKILL.md` |
| 🤖 **Agent** | Ayrı bağlamlı uzman işçi | **Yarı-otomatik** (niyet/delege) | `.claude/agents/<ad>.md` |
| ⌨️ **Komut** | Hazır prompt şablonu | **Manuel** (`/ad`) | `.claude/commands/<ad>.md` |

### Hook nasıl yaratılır
`settings.json`'a doğru şemayla yaz (matcher + iç `hooks` dizisi):
```json
{ "hooks": { "PostToolUse": [ { "matcher": "Write|Edit",
  "hooks": [ { "type": "command", "command": "..." } ] } ] } }
```
**Kullanım:** Otomatik — o dizinde `claude` açıkken olay olunca kendiliğinden çalışır.

### Agent nasıl yaratılır
`.claude/agents/<ad>.md` — YAML frontmatter + sistem promptu:
```markdown
---
name: ajan-adi
description: NE ZAMAN kullanılacağı (otomatik tetiklemeyi bu belirler)
tools: Read, Grep, Glob
---
Ajanın talimatları / kişiliği burada (sistem promptu).
```
**Kullanım:** "şunu şu ajana incelet" de (niyet) ya da Claude `description`'a göre kendi delege eder.

### Komut nasıl yaratılır
`.claude/commands/<ad>.md` — içerik prompt şablonu; `$ARGUMENTS` ek metni alır.
**Kullanım:** `/ad` yazarak (manuel).

> **Kapsam (hepsi için ortak):** proje (`<proje>/.claude/...`) yalnızca o projede; global (`~/.claude/...`) tüm projelerde. Hepsi, `claude`'un **başlatıldığı dizinden** yüklenir.

---

## 🏆 Faz 10 — Usta Workflow

> ✅ Tamamlandı · Mini Pano'ya localStorage kalıcılığı uçtan uca usta zinciriyle eklendi.

**Öğrendiklerim**
- **Usta zinciri:** Plan (Faz 4) → Uygula → code-reviewer (Faz 6) → Commit (Faz 5) → Test (Faz 11). Tek tek beceri değil, **bir akış yönetmek.**
- Capstone özellik (localStorage), Faz 4'te YAGNI ile ertelenmişti; gereksinim gerçek olunca eklendi.
- Aynı işte Faz 6'nın **HIGH bulgusu** (DOM'dan sayım kırılgan) da çözüldü → görevler artık **tek doğruluk kaynağı** olan bir diziden yönetiliyor; localStorage bu sayede temiz oturdu.
- code-reviewer **ONAY** verdi; tek pratik öneriyi (`gorevleriKaydet`'e `try/catch`) uyguladık → depo dolu/gizli sekme durumunda çökmüyor.

**Beni şaşırtan / fark ettiğim şey**
- Tek tek öğrenilen beceriler finalde bir **zincire** dönüştü; her parça bir öncekine bağlandı (plan disiplininden ajan incelemesine, oradan commit'e).

**Bir özelliği "bitti" saymadan önce:** planla → uygula → incelet → commit → (sonra) test.

---

## 🧪 Faz 11 — Test & Kalite

> ✅ Tamamlandı · Mini Pano çekirdek mantığı için TDD (RED→GREEN) ile 5 test yazıldı; `node --test` ile geçti.

**Öğrendiklerim**
- **TDD döngüsü canlı:** önce test (RED — başarısız), sonra mantık (GREEN — geçer). Test ilk çalıştırmada başarısız olmazsa bir şey ölçtüğünden emin olamazsın.
- **`node --test`** Node 18+'da dahili gelir → test için **kurulum/çerçeve gerekmez** (sıfır bağımlılık).
- **Test edilebilirlik için mantığı ayır:** DOM'a bağlı kodu test etmek zor; saf (pure) fonksiyonları ayrı bir modüle çıkarınca kolayca test edilir.
- **AAA deseni** (Arrange-Act-Assert) ve **davranışı anlatan test isimleri** okunabilirliği artırır.
- **Immutability'yi de test ettik:** fonksiyonlar orijinal diziyi bozmuyor, yeni dizi döndürüyor.

**Beni şaşırtan / fark ettiğim şey**
- Bu faz aslında **benim `/yeni-faz` komutumun ürettiği** fazdı — kendi yarattığım araç, müfredata yeni ve kaliteli bir konu kazandırdı.
- Test için ağır bir kurulum gerekmiyormuş; `node --test` tek başına yetiyor.

**DRY notu:** Saf mantık ayrı modüle çıkınca tekrar oluşmaması için `index.html` de o modülü kullanacak şekilde bağlanmalı (gerçek projede yapılır).

---

<!-- Sonraki fazlar ilerledikçe buraya eklenecek -->
