const Pool = require('pg').Pool;

const pool = new Pool({
  user: 'jordanxx',
  password: 'Spinners1',
  host: 'localhost',
  port: 5432,
  database: 'Jordan'  // Replace this with your actual database name
});

module.exports = pool;