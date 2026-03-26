import Joi from "joi";

// AUTH VALIDATION
export const registerSchema = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

// USER VALIDATION
export const userUpdateSchema = Joi.object({
    name: Joi.string().min(3).max(50),
    email: Joi.string().email(),
    role: Joi.string().valid("admin", "user"),
});

// PRODUCT VALIDATION
export const productSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    description: Joi.string().allow(""),
    price: Joi.number().positive().required(),
    quantity: Joi.number().integer().min(0).default(0),
});