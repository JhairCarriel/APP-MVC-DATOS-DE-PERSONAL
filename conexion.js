const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'base01',
  connectionLimit: 5,
  connectTimeout: 10000,
  acquireTimeout: 20000,
  ssl: process.env.DB_HOST ? { rejectUnauthorized: true } : undefined
});

module.exports = pool;
