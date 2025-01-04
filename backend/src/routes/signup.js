const express = require('express');
const router = express.Router();
const Joi = require('joi');

// Controller (or logic) for signup
router.post('/', (req, res) => {
    const schema = Joi.object({
        username: Joi.string().min(3).required(),
        password: Joi.string().min(6).required()
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    // Your signup logic here
    res.status(200).send('User signed up successfully!');
});

module.exports = router;
