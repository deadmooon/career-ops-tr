# career-ops-tr

Türkiye iş piyasası için yapay zeka destekli iş arama ve CV optimizasyon sistemi.

CareershipAI platformunun iş tarama motoru. Claude Code, OpenCode veya herhangi bir AI CLI ile çalışır.

## Özellikler

- Türk iş portallarını tara (kariyer.net, techcareer.net, youthall.com)
- İlanlara göre CV'ni otomatik özelleştir
- Günlük mail bildirimi
- Başvuru takibi

## Hızlı Başlangıç

```bash
npm install
node doctor.mjs --json
```

İlk çalıştırmada sistem seni yönlendirecek.

## Desteklenen Portallar

| Portal | Yöntem |
|--------|--------|
| kariyer.net | Web araması |
| techcareer.net | Doğrudan API |
| youthall.com | Web araması |
| LinkedIn TR | Web araması |
| Glassdoor TR | Web araması |
| Şirket sayfaları | Yapılandırılabilir |

## Kullanım

```
/career-ops-tr                    → Komut merkezi
/career-ops-tr <ilan URL veya metin>  → Otomatik değerlendirme
/career-ops-tr tara               → Yeni ilanları tara
/career-ops-tr cv                 → CV PDF üret
/career-ops-tr takip              → Başvuru durumu
```

## Katkı

Issue aç → tartış → PR ile birleştir.
