import z from "zod";

export const loginSchema = z.object({
  email: z.email("সঠিক ইমেইল আইডি দিন").min(1, "আপনার ইমেইল আইডি দিন"),
  password: z.string().min(1, "আপনার পাসওয়ার্ড দিন"),
});
export const registerSchema = z.object({
  name: z.string().nonempty("আপনার নাম লিখুন"),
  email: z.email().nonempty("আপনার ইমেইল আইডি দিন"),
  phone: z
    .string()
    .trim()
    .refine((val) => val === "" || /^\d{11}$/.test(val), {
      message: "মোবাইল নম্বর ১১ সংখ্যার হতে হবে",
    })
    .optional(),
  password: z
    .string()
    .nonempty("আপনার পাসওয়ার্ড দিন")
    .min(6, "পাসওয়ার্ড অবশ্যই ৬ অক্ষরের হতে হবে"),
});
