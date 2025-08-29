import Joi from "joi";

export const userValidator = Joi.object({
  name: Joi.string().min(3).max(20).required().messages({
    "string.min": "Name lenght min - 3",
    "string.max": "Name lenght max - 20",
  }),
  email: Joi.string().min(6).max(18).required().messages({
    "string.min": "Email lenght min - 6",
    "string.max": "Email lenght max - 18",
  }),
  password: Joi.string().min(3).max(8).required().messages({
    "string.min": "Password lenght min - 3",
    "string.max": "Password lenght max - 8",
  }),
  age: Joi.number().min(1).max(100).required().messages({
    "number.min": "Age must be at least 1",
    "number.max": "Age must be at most 100",
  }),
});
