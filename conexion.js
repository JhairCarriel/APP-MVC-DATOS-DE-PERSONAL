const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: 'localhost',
  user: 'root',
  password: 'jhair',
  database: 'base01',
  connectionLimit: 5
});

module.exports = pool;
