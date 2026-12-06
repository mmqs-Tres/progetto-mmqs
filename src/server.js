require('dotenv').config();

const fs = require('fs');
const https = require('https');
const path = require('path');

const app = require('./app');
const { initDatabase } = require('./db/database');

const PORT = Number(process.env.PORT) || 3000;
const keyPath = path.resolve(process.env.TLS_KEY_PATH || path.join(__dirname, '..', 'certs', 'server.key'));
const certPath = path.resolve(process.env.TLS_CERT_PATH || path.join(__dirname, '..', 'certs', 'server.crt'));

if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
  console.error(
    `Certificati TLS mancanti (${keyPath}, ${certPath}). ` +
    'Imposta TLS_KEY_PATH e TLS_CERT_PATH in .env oppure genera un certificato locale in certs/.'
  );
  process.exit(1);
}

const tlsOptions = {
  key: fs.readFileSync(keyPath),
  cert: fs.readFileSync(certPath),
  minVersion: 'TLSv1.2'
};

initDatabase();

https.createServer(tlsOptions, app).listen(PORT, () => {
  console.log(`PharmaPuglia OpenCare attivo su https://localhost:${PORT}`);
});
