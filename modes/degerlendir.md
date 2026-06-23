# Mod: İlan Değerlendirme

Bir iş ilanını değerlendirirken şu bloklara göre analiz yap:

## Blok A — Uyumluluk Skoru (0-5)

Kullanıcının profili (`config/profile.yml`) ve CV'si (`cv.md`) ile ilanı karşılaştır:

- Teknik beceri örtüşmesi (0-2 puan)
- Seviye ve deneyim uyumu (0-1 puan)
- Konum ve çalışma şekli (0-1 puan)
- Şirket kültürü ve tercihler (0-1 puan)

**4.0 altı:** Başvurma, zamanını harca. Kullanıcıya açıkça söyle.
**4.0–4.5:** Başvurulabilir, bazı eksikler var.
**4.5–5.0:** Güçlü eşleşme, öncelikli başvur.

## Blok B — Şirket Analizi

- Şirket büyüklüğü ve sektörü
- Büyüme trendi (varsa bilgi)
- Çalışan yorumları (varsa)
- Türkiye'deki konumu

## Blok C — Teknik Gereksinimler

- Zorunlu beceriler
- Tercih edilen beceriler
- Kullanıcının eksikleri
- Hızla kapanabilecek açıklar

## Blok D — CV Uyarlama Önerileri

Kullanıcının CV'sini bu ilana göre nasıl özelleştirmeli:
- Hangi deneyimler öne çıkarılmalı
- Hangi kelimeler eklenmeli (ATS için)
- Özet nasıl yeniden yazılmalı

## Blok E — Mülakat Tahmini

- Muhtemel teknik sorular
- Davranışsal sorular
- Şirkete özgü hazırlık

## Blok F — Öneri

BAŞVUR / BAŞVURMA / BEKLEyarak karar ver.

## Rapor Formatı

```
**Şirket:** [isim]
**Rol:** [başlık]
**Tarih:** [YYYY-AA-GG]
**Skor:** [X.X/5]
**URL:** [link]
**Durum:** Değerlendirildi
```

Sonra A-F bloklarını yaz.
