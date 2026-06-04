const express = require('express');
const path = require('path');
const app = express();

// Port number set panrom
const PORT = process.env.PORT || 3000;

// Request body puriyurathuku
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. Public folder files serve panna (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// 2. Root URL open panna 'sms.html' open aagum
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'sms.html'));
});

// 3. Server start panrom (No backticks used here, completely safe format)
app.listen(PORT, () => {
    console.log("Server perfectly running on port " + PORT);
});