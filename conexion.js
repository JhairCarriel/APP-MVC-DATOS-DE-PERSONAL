const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'jhair',
  database: process.env.DB_NAME || 'base01',
  connectionLimit: 5,
  ssl: process.env.DB_HOST ? { rejectUnauthorized: true } : undefined
});

pool.getConnection()
  .then(conn => {
    console.log('CONEXION OK a', process.env.DB_HOST || 'localhost');
    conn.release();
  })
  .catch(err => {
    console.log('ERROR DE CONEXION:', err.code, '-', err.text || err.message);
  });

module.exports = pool;
