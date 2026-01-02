const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { parse } = require('csv-parse');
const fs = require('fs');
const db = require('./db');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// GET /api/transactions
app.get('/api/transactions', (req, res) => {
    try {
        const stmt = db.prepare('SELECT * FROM transactions ORDER BY date DESC');
        const transactions = stmt.all();
        res.json(transactions);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        res.status(500).json({ error: 'Failed to fetch transactions' });
    }
});

// POST /api/upload
app.post('/api/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const results = [];
    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (data) => results.push(data))
        .on('end', () => {
            // Basic validation and insertion
            const insert = db.prepare(`
        INSERT INTO transactions (date, description, amount, currency, category)
        VALUES (@date, @description, @amount, @currency, @category)
      `);

            const insertMany = db.transaction((transactions) => {
                for (const tx of transactions) {
                    // Adapt keys if CSV headers differ - for now assuming CSV matches exactly or we map carefully
                    // Let's normalize keys to lowercase just in case
                    const normalized = {};
                    for (const key in tx) {
                        normalized[key.toLowerCase()] = tx[key];
                    }

                    insert.run({
                        date: normalized.date || new Date().toISOString().split('T')[0], // Fallback if missing
                        description: normalized.description || 'No Description',
                        amount: parseFloat(normalized.amount) || 0,
                        currency: normalized.currency || 'USD',
                        category: normalized.category || 'Uncategorized'
                    });
                }
            });

            try {
                insertMany(results);
                // Clean up uploaded file
                fs.unlinkSync(req.file.path);
                res.json({ message: `Successfully imported ${results.length} transactions` });
            } catch (error) {
                console.error('Import error:', error);
                res.status(500).json({ error: 'Failed to import transactions' });
            }
        })
        .on('error', (error) => {
            console.error('CSV parse error:', error);
            res.status(500).json({ error: 'Failed to parse CSV' });
        });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
