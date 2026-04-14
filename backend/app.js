const express = require('express');
const cors = require('cors');

const inferenceRoutes = require('./server');

const app = express();

app.use(cors());
app.use(express.json());

// Kopplar inference routes
app.use('/analyze', inferenceRoutes);

app.listen(3000, () => {
    console.log('Backend is running at http://localhost:3000');
});
