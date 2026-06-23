# career-ops-tr

Türkiye iş piyasası için AI destekli iş arama sistemi. Kariyer.net, techcareer.net ve diğer Türk portallarını tarar, CV'yi optimize eder, başvuruları takip eder.

## İlk Kurulum

```bash
node doctor.mjs --json
```

Eksik dosyalar varsa sistem yönlendirecek. `cv.md` ve `config/profile.yml` zorunlu.

## Temel Dosyalar

| Dosya | İşlev |
|-------|-------|
| `cv.md` | Ana CV (senin CV'n buraya) |
| `config/profile.yml` | Hedef rol, maaş, tercihler |
| `portals.yml` | Hangi şirketler/portallar taransın |
| `data/basvurular.md` | Başvuru takip tablosu |
| `data/pipeline.md` | Değerlendirilecek URL'ler |
| `raporlar/` | İlan değerlendirme raporları |

## Komutlar

| Kullanıcı ne derse | Mod |
|-------------------|-----|
| İlan URL veya metni yapıştırırsa | otomatik-pipeline |
| "tara" veya "yeni ilan ara" | `tara` |
| "cv yap" veya "pdf" | `cv` |
| "başvurularım" | `takip` |
| "bu ilana göre cv düzenle" | `cv-düzenle` |
| "mülakat hazırlığı" | `mülakat` |
| "kapak mektubu yaz" | `kapak` |

## Veri Kuralları

- `cv.md` — senin CV'n, ASLA otomatik güncellenmez
- `config/profile.yml` — kişisel tercifler, ASLA otomatik güncellenmez
- `data/` ve `raporlar/` — sistem yönetir

## Etik Kural

**Başvur** butonuna tıklama olmadan HİÇBİR başvuru gönderme. Kullanıcı her başvuruyu onaylamalı.

Düşük uyumluluk skoru (4.0/5 altı) → başvuru tavsiye edilmez.
