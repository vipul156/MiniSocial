const { z } = require('zod');

const createPostSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters').max(100),
    description: z.string().min(10, 'Description must be at least 10 characters')
  })
});

const updatePostSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters').max(100).optional(),
    description: z.string().min(10, 'Description must be at least 10 characters').optional()
  }),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Post ID')
  })
});

module.exports = { createPostSchema, updatePostSchema };
