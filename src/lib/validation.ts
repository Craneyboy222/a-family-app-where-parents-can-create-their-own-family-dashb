import Joi from 'joi';

export const validateUser = (user: any) => {
  const schema = Joi.object({
    name: Joi.string().max(100).required(),
    role: Joi.string().valid('Parent', 'Child', 'Grandparent').required(),
    email: Joi.string().email().required(),
    passwordHash: Joi.string().required(),
  });
  const { error } = schema.validate(user);
  if (error) throw new Error(`User validation error: ${error.message}`);
};

export const validateFamily = (family: any) => {
  const schema = Joi.object({
    familyName: Joi.string().max(100).required(),
  });
  const { error } = schema.validate(family);
  if (error) throw new Error(`Family validation error: ${error.message}`);
};

export const validateChore = (chore: any) => {
  const schema = Joi.object({
    familyId: Joi.number().required(),
    description: Joi.string().max(255).required(),
    assignedTo: Joi.number().required(),
    dueDate: Joi.date().required(),
    status: Joi.string().valid('Pending', 'Completed').required(),
  });
  const { error } = schema.validate(chore);
  if (error) throw new Error(`Chore validation error: ${error.message}`);
};