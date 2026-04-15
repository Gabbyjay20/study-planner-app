const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Initialize SQLite database
const db = new sqlite3.Database('./studyplanner.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        // Create plans table if it doesn't exist
        db.run(`CREATE TABLE IF NOT EXISTS plans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            subject TEXT NOT NULL,
            time TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
    }
});

// Route to get all plans
app.get('/api/plans', (req, res) => {
    db.all('SELECT * FROM plans ORDER BY created_at DESC', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Route to add a new plan
app.post('/api/plans', (req, res) => {
    const { subject, time } = req.body;
    if (!subject || !time) {
        return res.status(400).json({ error: 'Subject and time are required' });
    }
    db.run('INSERT INTO plans (subject, time) VALUES (?, ?)', [subject, time], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ id: this.lastID, subject, time });
    });
});

// Route to delete a plan
app.delete('/api/plans/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM plans WHERE id = ?', id, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Plan deleted', changes: this.changes });
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve the view plans page
app.get('/view-plans', (req, res) => {
    res.sendFile(path.join(__dirname, 'view-plans.html'));
});

// Serve the statistics page
app.get('/statistics', (req, res) => {
    res.sendFile(path.join(__dirname, 'statistics.html'));
});

app.listen(port, () => {
    console.log(`Study Planner app listening at http://localhost:${port}`);
});