import Joi from 'joi';

export const updateUserSchema = Joi.object({
  name: Joi.string().trim().max(50),
  email: Joi.string().email()
}).min(1);
