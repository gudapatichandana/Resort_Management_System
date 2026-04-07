const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// API Endpoints for Orders
app.post('/api/orders', (req, res) => {
    const { items, total_price, room_number } = req.body;
    const itemsStr = JSON.stringify(items);
    
    const query = `INSERT INTO orders (items, total_price, room_number) VALUES (?, ?, ?)`;
    db.run(query, [itemsStr, total_price, room_number], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ id: this.lastID, message: 'Order placed successfully' });
    });
});

app.get('/api/orders', (req, res) => {
    db.all(`SELECT * FROM orders ORDER BY timestamp DESC`, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows.map(row => ({
            ...row,
            items: JSON.parse(row.items)
        })));
    });
});

// API Endpoints for Bookings
app.post('/api/bookings', (req, res) => {
    const { first_name, last_name, email, phone, checkin_date, checkout_date, suite_type, num_rooms } = req.body;
    
    const query = `INSERT INTO bookings (first_name, last_name, email, phone, checkin_date, checkout_date, suite_type, num_rooms) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.run(query, [first_name, last_name, email, phone, checkin_date, checkout_date, suite_type, num_rooms], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ id: this.lastID, message: 'Booking successful' });
    });
});

app.get('/api/bookings', (req, res) => {
    db.all(`SELECT * FROM bookings ORDER BY timestamp DESC`, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

module.exports = app;
