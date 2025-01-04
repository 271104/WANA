const Joi = require("joi");
const userService = require("../services/signup");

const userSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("admin", "supervisor").default("supervisor"),
});

async function createdUser(req, res) {
  try {
    // Validate input data
    const userData = await userSchema.validateAsync(req.body);

    // Call the service layer to create the user
    const user = await userService.createdUser(userData);

    // Remove sensitive data before responding
    delete user.password;

    // Send success response
    res.status(201).json({ user, message: "Account created successfully" });
  } catch (error) {
    console.error(error);

    // Handle validation errors
    if (error.isJoi) {
      return res.status(422).json({ message: error.message });
    }

    // Handle other errors
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = { createdUser };
