"use client";

import { loginSchema } from "@/schema/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  LuChevronRight,
  LuEye,
  LuEyeClosed,
  LuKey,
  LuMail,
} from "react-icons/lu";
import z from "zod";

type LoginFormData = z.infer<typeof loginSchema>;

const page = () => {
  const [isVisible, setIsVisible] = useState<Boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<LoginFormData> = (data) => {
    console.log(data);
  };

  return (
    <form className="fieldset" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="font-bold text-xl">স্বাগতম, লগিন করুন</h1>
      <p className="opacity-80">আপনার একাউন্টে প্রবেশ করতে তথ্য দিন</p>

      <label className="label">ইমেইল</label>
      <label className={`input ${errors.email && "input-error"}`}>
        <LuMail className="opacity-50 h-[1em]" />
        <input
          type="email"
          placeholder="user@domain.com"
          {...register("email")}
        />
      </label>

      {errors.email && <p className="text-error">{errors.email.message}</p>}

      <label className="label">পাসওয়ার্ড</label>
      <label className={`input ${errors.password && "input-error"}`}>
        <LuKey className="h-[1em] opacity-50" />
        <input type="password" placeholder="******" {...register("password")} />
        <button
          title="পাসওয়ার্ড দেখুন"
          className="cursor-pointer"
          type="button"
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? <LuEye /> : <LuEyeClosed />}
        </button>
      </label>
      {errors.password && (
        <p className="text-error">{errors.password.message}</p>
      )}
      <Link href="/forgot-password" className="link link-hover link-info">
        <p>পাসওয়ার্ড ভুলে গেছেন?</p>
      </Link>
      <button type="submit" className="btn btn-main-primary mt-4">
        লগিন <LuChevronRight />
      </button>
      <p className="text-center">
        একাউন্ট নেই?
        <Link href="/register" className="link link-info link-hover">
          {" "}
          একাউন্ট তৈরি করুন
        </Link>
      </p>
    </form>
  );
};

export default page;
