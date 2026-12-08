
import { z } from "zod";

export const registerschema = z.object({
    name: z.string()
        .min(3, "Name must contain at least 3 characters"),

    email: z.string()
        .email("Enter a valid email address"),

    password: z.string()
        .min(8, "Password must contain at least 8 characters"),

    age: z.number()
        .min(18, "Age must be at least 18")
        .max(100, "Enter a valid age")
});
