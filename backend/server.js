const express = require('express');
const app = express();
const db = require("./config/db")
require('dotenv').config()

app.use(express.json())
app.get("/", (req, res) => res.send("API Running"))
app.get("/animes", async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM animes')
        res.status(200).json(result.rows)
    } catch (error) {
        console.error("DATABASE ERROR: ", error.message);
        res.status(500).json({ error: error.message })
    }
})
app.get("/columns", async (req, res) => {
    try {
        const result = await db.query('SELECT status, count(*) FROM animes GROUP BY status ORDER BY status')
        res.status(200).json(result.rows)
    } catch (error) {
        console.error("DATABASE ERROR: ", error.message);
        res.status(500).json({ error: error.message })
    }
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

module.exports = app;