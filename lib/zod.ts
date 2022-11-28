import { z } from "zod";

const genericString = z.string().min(8);

// Auth Schema
const registerSchema = z.object({
  username: genericString,
  name: z.string().min(4),
  email: z.string().email(),
  password: genericString,
});
const loginSchema = z.object({
  username: genericString,
  password: genericString,
});

// Song Schema
const createSongSchema = z.object({
  judul: genericString,
});

const updateSongSchema = z.object({
  judul: genericString,
});

export default {
  registerSchema,
  loginSchema,
  createSongSchema,
  updateSongSchema,
};
