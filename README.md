# TaskFlow API 📋

**Görev ve Proje Yönetim Sistemi — REST API**
Node.js ile Backend Programlama Bitirme Projesi

TaskFlow; bir yazılım ekibindeki görevlerin oluşturulmasını, çalışanlara atanmasını, durumlarının takip edilmesini, önceliklendirilmesini, filtrelenmesini ve raporlanmasını sağlayan bir REST API'dir. Node.js ve Express.js ile geliştirilmiştir; veriler JSON dosyasında saklanır.

> 📄 Proje tanıtım dokümanı: [`docs/PROJE_TANITIM.md`](docs/PROJE_TANITIM.md)
> 📘 API dokümantasyonu: [`docs/API.md`](docs/API.md)
> 🧪 Test senaryoları: [`docs/TEST_SENARYOLARI.md`](docs/TEST_SENARYOLARI.md)
> 📸 Postman ekran görüntüleri: [`docs/screenshots/`](docs/screenshots/)

---

## 🚀 Özellikler

**Zorunlu kapsam**
- ✅ Görev CRUD işlemleri (ekleme, listeleme, detay, güncelleme, silme)
- ✅ Express Router ile modüler routing yapısı
- ✅ Logger middleware (method, endpoint, zaman damgası → konsol + `logs/requests.log`)
- ✅ Postman test koleksiyonu

**İsteğe bağlı (ileri seviye)**
- ⭐ Duruma / önceliğe / kişiye göre filtreleme, arama, sayfalama, sıralama
- ⭐ Validation middleware (400 Bad Request + açıklayıcı hata mesajları)
- ⭐ Raporlama servisleri (tamamlanan, bekleyen, genel özet)
- ⭐ API dokümantasyonu, test dokümantasyonu ve otomatik testler

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Açıklama |
|-----------|----------|
| Node.js (18+) | Çalışma ortamı |
| Express.js 4 | Web sunucusu ve routing |
| JSON dosyası | Veri saklama (`src/data/tasks.json`) |
| Postman | API testleri |
| node:test | Otomatik testler (ek kütüphane gerekmez) |

---

## 📦 Kurulum ve Çalıştırma

### 1. Gereksinimler
- [Node.js](https://nodejs.org/) **18 veya üzeri** (kontrol: `node -v`)
- npm (Node.js ile birlikte gelir)
- [Postman](https://www.postman.com/downloads/) (test için)

### 2. Projeyi indirin
```bash
git clone https://github.com/eylemkurt/taskflow-api.git
cd taskflow-api
```
> Alternatif: GitHub'da **Code → Download ZIP** ile indirip klasörü açın.

### 3. Bağımlılıkları kurun
```bash
npm install
```

### 4. Sunucuyu başlatın
```bash
npm start
```
Konsolda şu çıktıyı görmelisiniz:
```
🚀 TaskFlow API çalışıyor: http://localhost:3000
```
Geliştirme modunda (dosya değiştikçe otomatik yeniden başlar):
```bash
npm run dev
```
Farklı port kullanmak için: `PORT=4000 npm start` (Windows PowerShell: `$env:PORT=4000; npm start`)

### 5. Test edin
Tarayıcıda açın: <http://localhost:3000/api/tasks>

### Diğer komutlar
| Komut | Açıklama |
|-------|----------|
| `npm run seed` | Örnek verileri (8 görev) yeniden yükler, `tasks.json`'u sıfırlar |
| `npm test` | Otomatik API testlerini çalıştırır (asıl veriyi etkilemez) |

---

## 📁 Klasör Yapısı

```
taskflow-api/
├── src/
│   ├── server.js                 # Sunucuyu başlatır
│   ├── app.js                    # Express uygulaması ve middleware sırası
│   ├── config.js                 # Port, dosya yolları, geçerli değerler
│   ├── routes/
│   │   ├── index.js              # /api ana router
│   │   ├── taskRoutes.js         # /api/tasks rotaları
│   │   └── reportRoutes.js       # /api/reports rotaları
│   ├── controllers/
│   │   ├── taskController.js     # Görev işlemleri
│   │   └── reportController.js   # Rapor işlemleri
│   ├── middlewares/
│   │   ├── logger.js             # İstek loglama (zorunlu)
│   │   ├── validateTask.js       # Veri doğrulama (isteğe bağlı)
│   │   ├── notFound.js           # 404 yanıtı
│   │   └── errorHandler.js       # Merkezi hata yönetimi
│   ├── services/
│   │   └── taskService.js        # JSON dosyası okuma/yazma (veri katmanı)
│   ├── data/
│   │   ├── tasks.json            # Uygulama verisi
│   │   └── seed.json             # Örnek başlangıç verisi
│   └── utils/
│       ├── AppError.js
│       └── seed.js
├── postman/
│   └── TaskFlow.postman_collection.json
├── docs/
│   ├── PROJE_TANITIM.md
│   ├── API.md
│   ├── TEST_SENARYOLARI.md
│   └── screenshots/              # Postman ekran görüntüleri
├── tests/api.test.js
├── logs/                         # requests.log burada oluşur
├── package.json
└── README.md
```

---

## 🔗 Endpoint Özeti

Temel adres: `http://localhost:3000/api`

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/health` | Sunucu sağlık kontrolü |
| **POST** | `/tasks` | Yeni görev ekle |
| **GET** | `/tasks` | Tüm görevleri listele |
| **GET** | `/tasks/:id` | Görev detayı |
| **PUT / PATCH** | `/tasks/:id` | Görev güncelle |
| **DELETE** | `/tasks/:id` | Görev sil |
| GET | `/tasks?status=completed` | Duruma göre filtrele |
| GET | `/tasks?priority=high` | Önceliğe göre filtrele |
| GET | `/tasks/search?keyword=backend` | Görev ara |
| GET | `/tasks/assignee/musa` | Kişiye atanmış görevler |
| GET | `/tasks?page=1&limit=10` | Sayfalama |
| GET | `/tasks?sort=createdAt` | Sıralama (azalan: `-createdAt`) |
| GET | `/reports/completed` | Tamamlanan görev sayısı |
| GET | `/reports/pending` | Bekleyen görev sayısı |
| GET | `/reports/summary` | Genel sistem özeti |

Ayrıntılı istek/yanıt örnekleri için: [`docs/API.md`](docs/API.md)

### Görev veri modeli
```json
{
  "id": "uuid",
  "title": "Login API endpoint'ini geliştir",
  "description": "Kullanıcı girişi için backend endpoint'i",
  "status": "pending | in-progress | completed",
  "priority": "low | medium | high",
  "assignee": "musa",
  "project": "TaskFlow Backend",
  "dueDate": "2026-12-30",
  "createdAt": "2026-12-01T09:00:00.000Z",
  "updatedAt": "2026-12-01T09:00:00.000Z"
}
```

---

## 🧪 Postman ile Test

1. Sunucuyu başlatın (`npm start`).
2. Postman'de **Import** → `postman/TaskFlow.postman_collection.json` dosyasını seçin.
3. **Görev CRUD (Zorunlu)** klasöründeki istekleri **sırayla** çalıştırın (1 → 6).
   - "1. Görev Ekle" isteği, oluşan görevin `id`'sini otomatik olarak `taskId` değişkenine kaydeder; sonraki istekler bunu kullanır.
4. Tüm koleksiyonu tek seferde çalıştırmak için: koleksiyon üzerinde **Run collection**.

Ekran görüntüleri `docs/screenshots/` klasöründe yer almaktadır.

---

## 📝 Logger Örneği

Her istek konsola ve `logs/requests.log` dosyasına yazılır:
```
[2026-12-12T15:46:54.571Z] GET /api/tasks -> 200 (4 ms)
[2026-12-12T15:47:10.102Z] POST /api/tasks -> 201 (6 ms)
[2026-12-12T15:47:21.330Z] DELETE /api/tasks/task-001 -> 200 (3 ms)
```

---

## 👤 Geliştirici

**Eylem Kurt** — [github.com/eylemkurt](https://github.com/eylemkurt)

Node.js Backend Programlama Eğitimi · 2026
