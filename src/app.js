const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(logger); // Her isteği kaydeder
app.use(express.json()); // JSON gövdesini okur

app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API', endpoints: '/tasks' });
});

app.use('/tasks', taskRoutes);

// Tanımsız adresler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint bulunamadı' });
});

// Genel hata yakalayıcı
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Geçersiz JSON formatı' });
  }
  console.error(err);
  res.status(500).json({ error: 'Sunucu hatası' });
});

module.exports = app;
