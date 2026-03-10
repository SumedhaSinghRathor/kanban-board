const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST || 'localhost',
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT || 5432
})

pool.on('connect', (client) => {
    client.query('SET search_path TO personal_stuff, public');
});

pool.on('error', (err, client) => {
    console.error('idle client error', err.message, err.stack);
})

module.exports = {
    query: (text, params) => pool.query(text, params),
}