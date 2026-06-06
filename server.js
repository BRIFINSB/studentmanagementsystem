const express = require('express');
const path = require('path');
const app = express();

// Public folder static files check panna
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'sms.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Port settings for all devices
app.listen(3000, '0.0.0.0', () => {
    console.log("Server perfectly running on port 3000");
});