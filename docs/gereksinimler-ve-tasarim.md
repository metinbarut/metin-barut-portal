# Gereksinimler ve tasarım

metinbarut.com portalının ne yapması gerektiği, nasıl kurulduğu ve neyin eksik olduğu.

Son güncelleme: 28 Aralık 2026, `v1.0.4` sürümüne göre. Kurulum ve yayına alma adımları [README](../README.md) dosyasında, kod yazarken uyulacak kurallar [CLAUDE.md](../CLAUDE.md) dosyasındadır.

## 1. Amaç ve kapsam

Portal, Metin Barut'un profilini, projelerini, araştırmalarını, yazılarını ve iş deneyimini beş dilde sunar. İçerik kod değiştirilmeden Sanity Studio'dan yönetilir.

Kapsam dışında olanlar: ziyaretçi hesabı, yorum, iletişim formu ve site içi arama. İletişim `mailto:` bağlantısıyla sağlanır.

## 2. Gereksinimler

Durumlar: **Var** (yayında), **Kısmen** (çalışıyor, eksiği var), **İçerik bekliyor** (kod hazır, kayıt yok).

### İşlevsel

| No | Gereksinim | Durum |
|---|---|---|
| G1 | Site Türkçe, İngilizce, Arapça, Bulgarca ve Rusça açılır. Arapça sağdan sola gösterilir. | Var |
| G2 | Dil belirtilmeyen adres, tarayıcının diline göre yönlendirilir. Uygun dil yoksa İngilizce açılır. | Var |
| G3 | Dil değiştirildiğinde ziyaretçi aynı sayfada kalır. | Var |
| G4 | Ana sayfada profil, projeler, araştırma, yazılar, deneyim ve iletişim bölümleri bulunur. | Var |
| G5 | Arayüz metinleri, profil ve listeler Sanity Studio'dan düzenlenir. | Var |
| G6 | CV ve ön yazı PDF olarak indirilir. Studio'dan yeni dosya yüklenebilir. | Var |
| G7 | Yazılar listelenir ve her yazının kendi sayfası olur. Çevirisi olmayan yazı ana dilinde gösterilir. | Var |
| G8 | Olmayan yazı adresi 404 durum kodu ve ziyaretçinin dilinde bir açıklama döndürür. | Var |
| G9 | Projeler ve deneyim beş dilde gösterilir. | Kısmen: başlangıç içeriğindeki özetler yalnızca Türkçe ve İngilizce, diğer dillerde İngilizcesi görünür |
| G10 | Yayınlar ve patentler listelenir. | İçerik bekliyor |

### İşlevsel olmayan

| No | Gereksinim | Durum |
|---|---|---|
| N1 | Studio'da yayımlanan değişiklik, yeniden yayına alma gerekmeden siteye yansır. | Var: sayfalar 60 saniyede bir yenilenebilir |
| N2 | Sanity'ye ulaşılamazsa ana sayfa ve yazı listesi varsayılan metinlerle açılır. | Var |
| N3 | Her sayfanın kendi canonical ve hreflang adresi olur, site haritası yazıları içerir. | Var: adresler `www.metinbarut.com` kullanır |
| N4 | Menü telefonda ekrana sığar ve bağlantı seçince, dışına dokununca ya da Escape ile kapanır. | Var: gerçek telefonda denenmedi |
| N5 | Gizli anahtar depoya girmez. | Var: Sanity proje kimliği ve veri kümesi adı herkese açık değerlerdir |
| N6 | Mesleki iddialar doğrulanabilir olur. Yayın, patent ve yazı uydurulmaz. | Süreç kuralı |
| N7 | Site, Edge AI ve Hybrid Edge Cloud uzmanlıklarını beş dilde başlık, açıklama, ana başlık ve yapısal veride (schema.org `ProfilePage`) belirtir. | Var: canlı metinler Sanity'deki kayda bağlıdır |
| N8 | Bağlantı paylaşıldığında görsel çıkar. | Var: tüm sayfalarda aynı görsel |
| N9 | Ziyaretler çerezsiz ölçülür. | Var: Vercel Web Analytics |

## 3. Mimari

```mermaid
flowchart LR
  E[Metin] --> S[Sanity Studio<br/>studio/]
  S --> D[(Sanity veri kümesi<br/>production)]
  D -->|GROQ| W[Next.js sitesi<br/>Vercel]
  W --> Z[Ziyaretçi]
  G[GitHub main] -->|otomatik yayın| W
```

| Parça | Teknoloji | Görevi |
|---|---|---|
| Site | Next.js 15 (App Router), React 18, JavaScript | Sayfaları sunucuda üretir |
| İçerik | Sanity | Metinleri, kayıtları ve dosyaları tutar |
| Studio | Sanity Studio, `studio/` klasörü | İçerik düzenleme ekranı. Siteden ayrı bir uygulamadır, bağımlılıkları da ayrıdır |
| Barındırma | Vercel | `main` dalını yayına alır, pull request'ler için önizleme üretir |

### Sayfalar

| Adres | İçerik |
|---|---|
| `/{dil}` | Ana sayfa |
| `/{dil}/writing` | Tüm yazılar |
| `/{dil}/writing/{slug}` | Yazı ya da 404 |
| `/sitemap.xml`, `/robots.txt` | Arama motorları için |
| `/game/*` | `GAME_ORIGIN` tanımlıysa eski oyunun sunucusuna aktarılır |

### Bir sayfanın üretilmesi

1. `middleware.js` dili olmayan adresi yönlendirir.
2. `lib/content.js` içindeki `getSite(dil)`, arayüz metinlerini ve profili Sanity'den alır. Boş alanları `lib/i18n.js` içindeki varsayılanlarla doldurur.
3. Listeler `lib/queries.js` içindeki sorgularla alınır.
4. Sayfa önbelleğe alınır ve 60 saniye sonra gelen ilk istekle arka planda yenilenir. Bu yüzden değişiklik bir sonraki ziyarette görünür.

## 4. İçerik modeli

| Tür | Kullanımı | Dil yapısı |
|---|---|---|
| `siteSettings` | Tüm arayüz metinleri, tek kayıt | Her dil için ayrı alan |
| `profile` | Profil, bağlantılar, CV ve ön yazı; tek kayıt (`metin-profile`) | Metinler her dil için ayrı alan |
| `project` | Ana sayfadaki projeler (`featured` açık olanlar) | Başlık ve özet her dil için ayrı alan |
| `experience` | İş deneyimi | Görev ve özet her dil için ayrı alan |
| `publication`, `patent` | Araştırma bölümü | Başlık ve özet her dil için ayrı alan |
| `post` | Yazılar | Ana dilde düz alanlar, isteğe bağlı `translations` |
| `category`, `author` | Yazıların kategorisi ve yazarı | Tek dil. Site yazarı göstermez |

Boş çeviri şöyle tamamlanır: arayüz metinleri ve profil `lib/i18n.js` varsayılanına, diğer kayıtlar İngilizceye, yazılar ana dildeki metne döner.

Başlangıç içeriği `seed/initial-content.ndjson` dosyasındadır: site metinleri, profil, 7 deneyim ve 3 proje. 25 Aralık 2026'da Sanity'ye aktarıldı. CV yalnızca ay ve yıl verdiği için deneyim tarihlerinde gün olarak ayın 1'i varsayıldı; site günü göstermez.

## 5. Tasarım kararları

| Karar | Gerekçe |
|---|---|
| Studio, `studio/` altında normal klasör olarak tutulur | Önceki git işaretçisinin kaynağı GitHub'da yoktu, temiz klonda klasör boş geliyordu |
| Yazılar diğer türlerden farklı olarak düz alan ve `translations` kullanır | Sanity'deki mevcut yazılar bu biçimde kayıtlı |
| Varsayılan metinler kodda da bulunur | Sanity erişilemez ya da alan boş olduğunda sayfa boş kalmaz |
| Yazı sayfasında Sanity hatası 404'e çevrilmez | Geçici bir hata, var olan yazıyı arama motorlarına silinmiş gibi göstermemeli |
| Yazı sayfasının üst ve alt bilgisi `layout.js` içindedir | `not-found.js` dil bilgisini almaz, sunucu bileşenlerini de kendisi gösteremez |
| Başlangıç içeriği `--missing` ile aktarılır | Studio'da yapılan düzenlemelerin üzerine yazılmaz |

**Görünüm:** Açık kâğıt rengi zemin, lacivert ve kiremit vurgular. Renkler `styles/tokens.css`, sınıflar `app/globals.css` dosyasındadır. Yazı tipleri Manrope, Newsreader ve DM Mono'dur, derleme sırasında indirilip siteyle birlikte sunulur. Düzen 900 ve 560 piksel genişlikte değişir. En küçük yazı 12 pikseldir; telefonda başlıklar 44, 34 ve 28 piksel olarak kademelenir.

**Çalışma biçimi:** Değişiklikler `ui_updates` dalına işlenir ve pull request ile `main` dalına alınır. Birleştirmeyi Metin onaylar. Otomatik test yoktur; `npm run lint` ve `npm run build` elle çalıştırılır.

## 6. Açık konular

**Metin'den beklenen içerik**

- IEEE yayınları: başlık, yazarlar, yayın yeri, tarih, bağlantı
- Patent başvuruları: başlık, numara, durum, tarih, bağlantı
- Yayımlanacak yeni yazılar
- Proje ve deneyim özetlerinin Arapça, Bulgarca ve Rusça çevirileri

**Teknik**

- `.env` ve `.env.local` depoda izleniyor. Şu an gizli değer içermiyorlar, ama ileride eklenecek bir anahtar yanlışlıkla herkese açık depoya gidebilir.
- Studio'nun yayın adresi depoda tanımlı değil.
- Projelerde görsel alanı yok.

## 7. Sürüm geçmişi

| Sürüm | Tarih | Öne çıkanlar |
|---|---|---|
| `v1.0.0` | 24 Aralık 2026 | Beş dilli site, araştırma bölümü |
| `v1.0.2` | 25 Aralık 2026 | Studio kodu depoda; CV, ön yazı, robots.txt ve site haritası 404 hataları ile canonical ve dil değiştirme düzeltmeleri |
| `v1.0.3` | 25 Aralık 2026 | Tüm içerik Sanity'den yönetiliyor ([PR 1](https://github.com/metinbarut/metin-barut-portal/pull/1)) |
| `v1.0.4` | 25 Aralık 2026 | Mobil menü düzeltmeleri ([PR 2](https://github.com/metinbarut/metin-barut-portal/pull/2)) |
