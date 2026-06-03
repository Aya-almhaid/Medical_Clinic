import joi from "joi";

export const registerSchema=  joi.object({
  name: joi.string().min(2).max(100).required().messages({
    "string.min": "Name should have at least 2 characters",
    "string.max": "Name should have at most 100 characters",
    "any.required": "Name is required",
    "string.empty": "Name cannot be empty"
  }),
  email: joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "any.required": "Email is required"
  }),
  hashedPassword: joi.string().min(8).max(100).required().messages({
    "string.min": "Password should have at least 8 characters",
    "string.max": "Password should have at most 100 characters",
    "any.required": "Password is required",
    messages: {
      "string.pattern.base": "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      "string.regex:": "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
    }
  }),
  role: joi.string().valid("patient", "doctor", "admin").default("patient").required.messages().messages({
    "any.required": "Role is required",
  "string.valid": "Role must be one of 'patient', 'doctor', or 'admin'",
  "string.required": "Role is required",
  "string.empty": "Role cannot be empty"


})});