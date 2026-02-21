import { z } from "zod";


const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, { message: "Email is required." })
  .email({ message: "Invalid email address." })
  .max(50, { message: "Email must be under 50 characters." });

const passwordSchema = z
  .string()
  .min(8, { message: "Password must be at least 8 characters." })
  .max(30, { message: "Password must be under 30 characters." });

// --- LOGIN SCHEMA ---
export const LoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { message: "Password is required." }), // Login doesn't need complexity checks
  code: z.string().length(6, "Code must be 6 digits").optional().or(z.literal("")),
});

// --- SIGNUP SCHEMA ---
export const SignupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(50),
    email: emailSchema,
    phone: z
      .string()
      .regex(/^\d{10}$/, "Phone must be exactly 10 digits"),
    password: passwordSchema
      .regex(/[A-Z]/, "Include at least one uppercase letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// --- TYPES ---
export type LoginInput = z.infer<typeof LoginSchema>;
export type SignupInput = z.infer<typeof SignupSchema>;