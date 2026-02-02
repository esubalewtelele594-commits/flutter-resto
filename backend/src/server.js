/**
 * This file is part of the Sandy Andryanto Resto Application.
 *
 * @author     Sandy Andryanto <sandy.andryanto.official@gmail.com>
 * @copyright  2025
 *
 * For the full copyright and license information,
 * please view the LICENSE.md file that was distributed
 * with this source code.
 */

const express = require('express'); // Web framework for building APIs
const bodyParser = require('body-parser'); // Middleware to parse request bodies
const cors = require("cors"); // Middleware to enable Cross-Origin Resource Sharing
const jwt = require('./config/jwt.js'); // JWT authentication configuration
const app = express(); // Initialize Express application

// Database Configuration
const dbConfig = require('./config/db.config');
const dbSeed = require('./config/db.seed.js')
const mongoose = require('mongoose');
const PORT = process.env.APP_PORT || 8000;

// Connect to MongoDB

mongoose.Promise = global.Promise;
mongoose.connect(dbConfig.url).then(() => {
    console.log("Databse Connected Successfully!!");
}).catch(err => {
    console.log('Could not connect to the database', err);
    process.exit();
});

// Middleware Setup
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(cors());
app.use(jwt());

// Initializing Routes
require("./config/route.config")(app);

// Error Handling Middleware

app.use(function (err, req, res, next) {
    if (err.status !== undefined && err.status != 200) {
        res.status(err.status).send({ error: err.message });
    }
})

// Start Server
app.listen(PORT, () => {
    dbSeed.run() // Seed database if needed
    console.log(`${(new Date().toString())} - Server is listening on port ${PORT}`);
});