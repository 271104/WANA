const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// Import Routes
const signupRoute = require('./routes/signup');
const loginRoute = require('./routes/login');
const sosRoute = require('./routes/sos');

// Import Scripts
const createAdminAccount = require('./scripts/admin');

// Initialize Express App
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Create Admin Account
createAdminAccount();

// Routes
app.use('/user', signupRoute);
app.use('/auth', loginRoute);
app.use('/sos', sosRoute);

// Start Server
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
