const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../../logs');
const logFile = path.join(logDir, 'app.log');
fs.mkdirSync(logDir, { recursive: true });

// Method, endpoint, zaman damgası ve durum kodunu kaydeder
function logger(req, res, next) {
  const time = new Date().toISOString();

  res.on('finish', () => {
    const line = `[${time}] ${req.method} ${req.originalUrl} -> ${res.statusCode}`;
    console.log(line);
    fs.appendFile(logFile, line + '\n', (err) => {
      if (err) console.error('Log yazılamadı:', err.message);
    });
  });

  next();
}

module.exports = logger;
