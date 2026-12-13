# TaskFlow – Proje Tanıtım Dokümanı

**Hazırlayan:** (Adın Soyadın)

## 1. Amaç
Bir yazılım şirketindeki görevlerin, projelerin ve çalışan sorumluluklarının takip edilebileceği bir REST API geliştirmek.

## 2. Senaryo
Ekip yöneticisi bir görev oluşturur, bir çalışana atar ve önceliğini belirler. Çalışan işe başladığında durumu `in-progress`, bitirdiğinde `completed` yapılır. Gereksiz kalan görevler silinir.

## 3. Sistem Özellikleri
- Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme
- Görevi çalışana atama (`assignee`) ve projeyle ilişkilendirme (`project`)
- Durum ve öncelik takibi
- Tüm istekleri kaydeden logger middleware

## 4. Veri Modeli (Task)
| Alan | Tip | Açıklama |
|---|---|---|
| id | number | Otomatik verilir |
| title | string | Zorunlu |
| description | string | Açıklama |
| status | string | pending, in-progress, completed |
| priority | string | low, medium, high |
| assignee | string | Atanan çalışan |
| project | string | Bağlı proje |
| createdAt / updatedAt | string | Otomatik tarih |

## 5. API Mimarisi
İstek → Logger → JSON okuyucu → Router → Controller → JSON dosyası

Veriler `src/data/tasks.json` dosyasında saklanır.

## 6. Endpoint Listesi
| Method | Adres | Başarılı | Hata |
|---|---|---|---|
| POST | /tasks | 201 | 400 |
| GET | /tasks | 200 | - |
| GET | /tasks/:id | 200 | 404 |
| PUT | /tasks/:id | 200 | 400, 404 |
| DELETE | /tasks/:id | 200 | 404 |

## 7. Kullanılan Teknolojiler
Node.js, Express.js, Postman
