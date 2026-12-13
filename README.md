# TaskFlow API

Node.js ve Express.js ile geliştirilmiş görev ve proje yönetim REST API'si.

## Gereksinimler
- Node.js 18.11 veya üzeri
- Postman (test için)

## Kurulum ve Çalıştırma
1. Projeyi indirin: `git clone <REPO_ADRESİ>`
2. Klasöre girin: `cd <KLASÖR_ADI>`
3. Bağımlılıkları kurun: `npm install`
4. Sunucuyu başlatın: `npm start` (geliştirme için `npm run dev`)
5. Adres: `http://localhost:3000`

## Endpoint'ler
| Method | Adres | Açıklama |
|---|---|---|
| POST | /tasks | Görev ekler |
| GET | /tasks | Görevleri listeler |
| GET | /tasks/:id | Görev detayı |
| PUT | /tasks/:id | Gönderilen alanları günceller |
| DELETE | /tasks/:id | Görevi siler |

## Klasör Yapısı
- `server.js`: sunucuyu başlatır
- `src/app.js`: Express ayarları
- `src/routes`: rotalar
- `src/controllers`: iş mantığı
- `src/middleware`: logger
- `src/utils`, `src/data`: JSON veri yönetimi

İstek kayıtları konsola ve `logs/app.log` dosyasına yazılır.
