# TaskFlow API Dokümantasyonu

**Temel adres:** `http://localhost:3000/api`
**İçerik tipi:** Tüm istek ve yanıtlar `application/json`

Tüm yanıtlar aynı yapıyı kullanır:
```json
{ "success": true, "message": "...", "data": { } }
```
Hata durumunda:
```json
{ "success": false, "message": "Hata açıklaması", "errors": ["..."] }
```

## HTTP Durum Kodları

| Kod | Anlamı |
|-----|--------|
| 200 | Başarılı |
| 201 | Kayıt oluşturuldu |
| 400 | Geçersiz / eksik veri (validation) veya hatalı JSON |
| 404 | Görev ya da endpoint bulunamadı |
| 500 | Sunucu hatası |

---

## 1. Görev Ekleme
`POST /api/tasks`

**İstek gövdesi**
```json
{
  "title": "Kullanıcı kayıt API'si",
  "description": "Register endpoint'i geliştirilecek",
  "priority": "high",
  "assignee": "musa",
  "project": "TaskFlow Backend",
  "dueDate": "2026-12-30"
}
```
| Alan | Zorunlu | Kural |
|------|---------|-------|
| title | ✔ | 3–100 karakter |
| assignee | ✔ | en az 2 karakter |
| description | | en fazla 1000 karakter |
| priority | | `low`, `medium`, `high` (varsayılan `medium`) |
| status | | `pending`, `in-progress`, `completed` (varsayılan `pending`) |
| project | | metin |
| dueDate | | `YYYY-MM-DD` |

**Yanıt — 201 Created**
```json
{
  "success": true,
  "message": "Görev başarıyla oluşturuldu",
  "data": {
    "id": "3f0c2a5e-8b1d-4c7a-9f2e-1a2b3c4d5e6f",
    "title": "Kullanıcı kayıt API'si",
    "description": "Register endpoint'i geliştirilecek",
    "status": "pending",
    "priority": "high",
    "assignee": "musa",
    "project": "TaskFlow Backend",
    "dueDate": "2026-12-30",
    "createdAt": "2026-12-12T15:47:47.512Z",
    "updatedAt": "2026-12-12T15:47:47.512Z"
  }
}
```

**Yanıt — 400 Bad Request** (`{"title":"a","priority":"urgent"}` gönderildiğinde)
```json
{
  "success": false,
  "message": "Doğrulama hatası",
  "errors": [
    "title en az 3 karakterlik bir metin olmalıdır",
    "priority şu değerlerden biri olmalıdır: low, medium, high",
    "assignee alanı zorunludur"
  ]
}
```

---

## 2. Görev Listeleme
`GET /api/tasks`

**Yanıt — 200 OK**
```json
{
  "success": true,
  "count": 8,
  "data": [ { "id": "task-001", "title": "Login API endpoint'ini geliştir", "...": "..." } ]
}
```

### Sorgu parametreleri (isteğe bağlı, birlikte kullanılabilir)

| Parametre | Örnek | Açıklama |
|-----------|-------|----------|
| status | `?status=completed` | Duruma göre filtre |
| priority | `?priority=high` | Önceliğe göre filtre |
| assignee | `?assignee=musa` | Kişiye göre filtre |
| sort | `?sort=createdAt` / `?sort=-priority` | Sıralama; `-` azalan sıralama yapar. Alanlar: createdAt, updatedAt, dueDate, title, priority, status |
| page, limit | `?page=1&limit=10` | Sayfalama |

Örnek: `GET /api/tasks?status=pending&priority=high&sort=dueDate`

**Sayfalı yanıt örneği** (`?page=1&limit=2`)
```json
{
  "success": true,
  "count": 2,
  "total": 8,
  "page": 1,
  "limit": 2,
  "totalPages": 4,
  "data": [ { "id": "task-001", "...": "..." }, { "id": "task-002", "...": "..." } ]
}
```

---

## 3. Görev Detayı
`GET /api/tasks/:id`

**Yanıt — 200 OK**
```json
{
  "success": true,
  "data": {
    "id": "task-001",
    "title": "Login API endpoint'ini geliştir",
    "description": "Kullanıcı girişi için backend endpoint'i yazılacak",
    "status": "completed",
    "priority": "high",
    "assignee": "musa",
    "project": "TaskFlow Backend",
    "dueDate": "2026-12-05",
    "createdAt": "2026-12-01T09:00:00.000Z",
    "updatedAt": "2026-12-01T09:00:00.000Z"
  }
}
```

**Yanıt — 404 Not Found**
```json
{ "success": false, "message": "Görev bulunamadı (id: yok)" }
```

---

## 4. Görev Güncelleme
`PUT /api/tasks/:id` veya `PATCH /api/tasks/:id`

Sadece değiştirilmek istenen alanlar gönderilebilir. `id` ve `createdAt` değiştirilemez; `updatedAt` otomatik güncellenir.

**İstek gövdesi**
```json
{ "status": "in-progress", "priority": "medium" }
```

**Yanıt — 200 OK**
```json
{
  "success": true,
  "message": "Görev başarıyla güncellendi",
  "data": { "id": "task-005", "status": "in-progress", "priority": "medium", "...": "..." }
}
```
Görev yoksa **404**, veri geçersizse **400** döner.

---

## 5. Görev Silme
`DELETE /api/tasks/:id`

**Yanıt — 200 OK**
```json
{
  "success": true,
  "message": "Görev başarıyla silindi",
  "data": { "id": "task-005", "...": "..." }
}
```
Görev yoksa **404** döner.

---

## 6. Görev Arama
`GET /api/tasks/search?keyword=backend`

Başlık ve açıklama içinde (büyük/küçük harf duyarsız) arama yapar. `keyword` zorunludur (yoksa 400).
```json
{ "success": true, "keyword": "backend", "count": 2, "data": [ "..." ] }
```

## 7. Kullanıcı Bazlı Listeleme
`GET /api/tasks/assignee/:name`
```json
{ "success": true, "assignee": "musa", "count": 2, "data": [ "..." ] }
```

---

## 8. Raporlar

### `GET /api/reports/completed`
```json
{ "success": true, "data": { "completedCount": 2, "tasks": [ "..." ] } }
```

### `GET /api/reports/pending`
```json
{
  "success": true,
  "data": { "pendingCount": 4, "inProgressCount": 2, "notCompletedTotal": 6, "tasks": [ "..." ] }
}
```

### `GET /api/reports/summary`
```json
{
  "success": true,
  "data": {
    "totalTasks": 8,
    "byStatus": { "pending": 4, "in-progress": 2, "completed": 2 },
    "byPriority": { "low": 2, "medium": 3, "high": 3 },
    "byAssignee": {
      "musa": { "total": 2, "completed": 1 },
      "ayse": { "total": 2, "completed": 1 },
      "eylem": { "total": 2, "completed": 0 },
      "mehmet": { "total": 2, "completed": 0 }
    },
    "overdueTasks": 1,
    "completionRate": "25%",
    "generatedAt": "2026-12-12T15:47:47.537Z"
  }
}
```

---

## 9. Diğer

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/` | API bilgisi |
| GET | `/api/health` | Sağlık kontrolü |
| * | Tanımsız bir adres | 404 `Endpoint bulunamadı` |
