// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8000;

// Enable JSON parsing middleware for request bodies if needed
app.use(express.json());

/**
 * HTTP GET Endpoint: /api/random
 * Returns a new random number on every request.
 */
app.get('/api/random', (_req, res) => {
    res.set('Cache-Control', 'no-store');
    return res.status(200).json({
        result: Math.floor(Math.random()*1000+1)
    });
});

app.get('/', (_req, res) => {
    res.send('Welcome to the Random Number Generator API!');
});

// Spin up server instance on the specified network port
app.listen(PORT, () => {
    console.log(`Random Number Generator API is running at http://localhost:${PORT}`);
});


/*
to run this application, you need to have 
Node.js:v18.20.2
npm installed v10.5.0
*/