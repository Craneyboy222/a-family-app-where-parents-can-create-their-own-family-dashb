/* Validation rules */
import Joi from 'joi';

export const userValidationSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('Parent', 'Child', 'Grandparent').required(),
});

export const familyValidationSchema = Joi.object({
  familyName: Joi.string().min(3).max(100).required(),
});