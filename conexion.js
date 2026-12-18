const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'base01',
  connectionLimit: 5,
  minimumIdle: 0,
  connectTimeout: 20000,
  acquireTimeout: 30000,
  idleTimeout: 60000,
  ssl: process.env.DB_HOST
    ? { minVersion: 'TLSv1.2', rejectUnauthorized: true }
    : undefined
});

module.exports = pool;
