const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: 'localhost',
  user: 'root',
  password: '....',
  database: 'base01',
  connectionLimit: 5
});

module.exports = pool;
