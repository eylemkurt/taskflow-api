# TaskFlow — Proje Tanıtım Dokümanı

**Görev ve Proje Yönetim Sistemi API Geliştirme Projesi**
Node.js ile Backend Programlama — Bitirme Projesi · 2026

**Hazırlayan:** Eylem Kurt · [github.com/eylemkurt](https://github.com/eylemkurt)
**Repo:** <https://github.com/eylemkurt/taskflow-api>

---

## 1. Projenin Amacı

Bu projenin amacı, Node.js backend eğitimi boyunca edinilen bilgileri gerçek hayatta kullanılabilecek bir uygulama üzerinde göstermektir. Proje kapsamında; Node.js çalışma ortamı, Express.js ile sunucu geliştirme, REST API tasarımı, routing yapıları, middleware kullanımı, CRUD operasyonları ve JSON ile veri yönetimi uygulamalı olarak kullanılmıştır.

## 2. Senaryo

Bir yazılım şirketi; ekip içindeki görevleri, projeleri ve çalışanların sorumluluklarını tek bir sistem üzerinden takip etmek istemektedir. Şu anda görevler farklı yerlerde (mesajlaşma, tablo, e-posta) takip edildiği için kimin hangi işten sorumlu olduğu, hangi işlerin geciktiği ve ekibin genel durumu net görülememektedir.

**TaskFlow API**, bu ihtiyaca yönelik geliştirilmiş bir REST API'dir. Web veya mobil bir arayüz bu API'yi kullanarak:

- Yeni görev oluşturabilir,
- Görevleri çalışanlara atayabilir,
- Görevlerin durumunu (bekliyor / devam ediyor / tamamlandı) takip edebilir,
- Görevlere öncelik (düşük / orta / yüksek) verebilir,
- Görevleri filtreleyebilir, arayabilir ve temel raporlar alabilir.

## 3. Sistem Özeti

| Özellik | Açıklama |
|---------|----------|
| Mimari | REST API, katmanlı yapı (routes → controllers → services) |
| Teknolojiler | Node.js, Express.js |
| Veri saklama | JSON dosyası (`src/data/tasks.json`) |
| Middleware | Logger (zorunlu), Validation, 404 ve hata yönetimi |
| Test | Postman koleksiyonu + otomatik testler (`npm test`) |

### Veri Modeli — Görev (Task)

| Alan | Tip | Zorunlu | Açıklama |
|------|-----|---------|----------|
| `id` | string (UUID) | otomatik | Benzersiz kimlik |
| `title` | string | ✔ | Görev başlığı (3–100 karakter) |
| `description` | string | | Açıklama |
| `status` | `pending` / `in-progress` / `completed` | | Varsayılan: `pending` |
| `priority` | `low` / `medium` / `high` | | Varsayılan: `medium` |
| `assignee` | string | ✔ | Görevin atandığı çalışan |
| `project` | string | | Görevin ait olduğu proje |
| `dueDate` | `YYYY-MM-DD` | | Son teslim tarihi |
| `createdAt` / `updatedAt` | ISO tarih | otomatik | Oluşturma / güncelleme zamanı |

### API Mimarisi

```
İstek → Logger → JSON Parser → Router (/api/tasks, /api/reports)
      → [Validation] → Controller → Service (tasks.json) → JSON Yanıt
      → (Hata varsa) Error Handler / 404
```

### Temel Endpoint'ler

| Method | Endpoint | İşlem |
|--------|----------|-------|
| POST | `/api/tasks` | Görev ekleme |
| GET | `/api/tasks` | Görev listeleme |
| GET | `/api/tasks/:id` | Görev detayı |
| PUT | `/api/tasks/:id` | Görev güncelleme |
| DELETE | `/api/tasks/:id` | Görev silme |

İsteğe bağlı olarak filtreleme (`?status=`, `?priority=`), arama (`/tasks/search?keyword=`), kişi bazlı listeleme (`/tasks/assignee/:name`), sayfalama (`?page=&limit=`), sıralama (`?sort=`) ve raporlama (`/api/reports/completed`, `/pending`, `/summary`) uç noktaları da eklenmiştir.

## 4. Proje Aşamaları

1. **İhtiyaç analizi ve tasarım:** Senaryo, veri modeli ve endpoint listesi belirlendi.
2. **Backend altyapısı:** Node.js projesi oluşturuldu, Express kuruldu, klasör yapısı ve routing hazırlandı.
3. **CRUD ve middleware:** Görev yönetim modülü ve istekleri kaydeden logger middleware'i yazıldı.
4. **Test ve teslim:** Tüm CRUD uç noktaları Postman ile test edildi, dokümantasyon hazırlandı.
5. **İleri seviye (isteğe bağlı):** Filtreleme/arama/sayfalama, validation middleware ve raporlama servisleri eklendi.

## 5. Sonuç

TaskFlow API; görevlerin oluşturulması, atanması, takibi ve raporlanması için çalışan, modüler ve genişletilebilir bir backend sunmaktadır. Veri katmanı ayrı bir serviste tutulduğu için ileride JSON dosyası yerine MongoDB veya PostgreSQL gibi bir veritabanına kolayca geçilebilir; kullanıcı girişi (JWT) gibi özellikler de mevcut yapıya eklenebilir.
