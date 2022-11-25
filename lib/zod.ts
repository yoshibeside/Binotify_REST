import { z } from "zod";

const genericConstraintForString = z.string().min(8);

// registration schema
const regisScheme = z.object({
  username: genericConstraintForString,
  name: z.string().min(4),
  email: z.string().email(),
  password: genericConstraintForString,
});

const songScheme = z.object({
  judul: z.string().min(1),
  audiopath: z.string().min(1),
});

export default { regisScheme, songScheme };
