import { z } from "zod";

// Auth Schema
const registerSchema = z.object({
  username: z.string().min(5),
  name: z.string().min(4),
  email: z.string().email(),
  password: z.string().min(8),
});
const loginSchema = z.object({
  username: z.string().min(5),
  password: z.string().min(8),
});

// Song Schema
const createSongSchema = z.object({
  judul: z.string().min(1),
});

const updateSongSchema = z.object({
  judul: z.string().min(1).optional(),
});

export default {
  registerSchema,
  loginSchema,
  createSongSchema,
  updateSongSchema,
};
