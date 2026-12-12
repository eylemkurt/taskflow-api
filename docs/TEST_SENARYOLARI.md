# Test Senaryoları

Testler iki şekilde yapılmıştır:
1. **Postman** ile manuel test (`postman/TaskFlow.postman_collection.json`)
2. **Otomatik test** ile (`npm test` — 10 senaryo, Node.js yerleşik `node:test` modülü)

> Başlangıç verisi için `npm run seed` çalıştırılarak 8 örnek görev yüklenir.

## Zorunlu — CRUD Testleri

| # | Senaryo | İstek | Beklenen Sonuç | Durum |
|---|---------|-------|----------------|-------|
| 1 | Yeni görev ekleme | `POST /api/tasks` (geçerli gövde) | 201, görev `id` ile döner, `status: pending` | ✅ |
| 2 | Tüm görevleri listeleme | `GET /api/tasks` | 200, `data` dizi, `count` doğru | ✅ |
| 3 | Görev detayı | `GET /api/tasks/{id}` | 200, doğru görev döner | ✅ |
| 4 | Görev güncelleme | `PUT /api/tasks/{id}` `{"status":"in-progress"}` | 200, alan güncellenir, `updatedAt` değişir | ✅ |
| 5 | Görev silme | `DELETE /api/tasks/{id}` | 200, silinen görev döner | ✅ |
| 6 | Silinmiş görevi getirme | `GET /api/tasks/{id}` | 404, "Görev bulunamadı" | ✅ |

## Logger Testi

| # | Senaryo | Beklenen Sonuç | Durum |
|---|---------|----------------|-------|
| 7 | Herhangi bir istek atılır | Konsolda ve `logs/requests.log` dosyasında `[zaman] METHOD /endpoint -> durum (süre)` satırı oluşur | ✅ |

## İsteğe Bağlı — Gelişmiş Özellikler

| # | Senaryo | İstek | Beklenen Sonuç | Durum |
|---|---------|-------|----------------|-------|
| 8 | Duruma göre filtre | `GET /api/tasks?status=completed` | Sadece tamamlanan görevler (2) | ✅ |
| 9 | Önceliğe göre filtre | `GET /api/tasks?priority=high` | Sadece yüksek öncelikliler (3) | ✅ |
| 10 | Arama | `GET /api/tasks/search?keyword=backend` | Başlık/açıklamada "backend" geçenler | ✅ |
| 11 | Kişi bazlı listeleme | `GET /api/tasks/assignee/musa` | musa'ya atanmış görevler (2) | ✅ |
| 12 | Sayfalama | `GET /api/tasks?page=2&limit=3` | 3 kayıt, `totalPages: 3` | ✅ |
| 13 | Sıralama | `GET /api/tasks?sort=-priority` | İlk kayıt `high` öncelikli | ✅ |
| 14 | Geçersiz filtre | `GET /api/tasks?status=abc` | 400, geçerli değerler listelenir | ✅ |

## İsteğe Bağlı — Validation

| # | Senaryo | İstek | Beklenen Sonuç | Durum |
|---|---------|-------|----------------|-------|
| 15 | Eksik/geçersiz alanlar | `POST /api/tasks` `{"title":"a","priority":"urgent"}` | 400, 3 hata mesajı | ✅ |
| 16 | Hatalı JSON | `POST /api/tasks` gövde: `{bad` | 400, "Geçersiz JSON formatı" | ✅ |
| 17 | Boş güncelleme | `PUT /api/tasks/{id}` `{}` | 400, "en az bir alan gönderilmelidir" | ✅ |

## İsteğe Bağlı — Raporlar

| # | Senaryo | İstek | Beklenen Sonuç | Durum |
|---|---------|-------|----------------|-------|
| 18 | Tamamlanan sayısı | `GET /api/reports/completed` | `completedCount: 2` | ✅ |
| 19 | Bekleyen sayısı | `GET /api/reports/pending` | `pendingCount: 4` | ✅ |
| 20 | Genel özet | `GET /api/reports/summary` | Durum/öncelik/kişi dağılımı, tamamlanma oranı | ✅ |
| 21 | Bilinmeyen endpoint | `GET /api/olmayan` | 404, "Endpoint bulunamadı" | ✅ |
