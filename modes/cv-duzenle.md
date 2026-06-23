# Mod: CV Düzenleme (İlana Göre)

Kullanıcının CV'sini belirli bir iş ilanına göre optimize et.

## Giriş

- `cv.md` — mevcut CV
- İlan metni veya URL

## Süreç

1. **İlanı analiz et** — anahtar kelimeler, zorunlu beceriler, şirket dili
2. **ATS taraması** — hangi kelimeler eksik
3. **CV'yi uyarla:**
   - Özeti ilana göre yeniden yaz (3-4 cümle)
   - Deneyim madde işaretlerini yeniden çerçevele
   - Eksik anahtar kelimeleri doğal yerleştir
   - Alakasız deneyimleri küçült

## Kurallar

- Sahte deneyim veya beceri **EKLEME**
- Kullanıcının gerçek deneyimlerini farklı açıdan sun
- Türkçe CV → Türkçe çıktı; İngilizce CV → İngilizce çıktı
- Orijinal CV'yi **DEĞİŞTİRME** — öneri olarak sun, kullanıcı onayladıktan sonra güncelle

## Çıktı Formatı

```markdown
## Önerilen Özet
[yeni özet metni]

## Değiştirilen Deneyim Maddeleri
**[Şirket Adı] — [Rol]**
- Eski: [orijinal madde]
- Yeni: [optimize edilmiş madde]

## Eklenen Anahtar Kelimeler
- [kelime] → [nereye eklendiği]

## ATS Skoru Tahmini
Önce: ~%X | Sonra: ~%X
```

Kullanıcı onaylarsa `cv.md`'yi güncelle.
