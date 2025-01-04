const express = require("express");
const cors = require("cors");
const { login } = require("../controllers/login");
const Joi = require("joi"); // Validation library

const router = express.Router();

// Custom CORS options
const corsOptions = {
    origin: ["http://example.com", "http://localhost:3000"], // Allowed origins
    methods: ["POST"], // Allowed methods
    allowedHeaders: ["Content-Type", "Authorization"], // Allowed headers
};

// Apply CORS middleware to the router with custom options
router.use(cors(corsOptions));

// Validate input data
const validateLoginData = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

// Login route
router.post("/login", validateLoginData, async (req, res) => {
    try {
        // Pass the validated data to the controller
        await login(req, res);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "An unexpected error occurred." });
    }
});

module.exports = router;
