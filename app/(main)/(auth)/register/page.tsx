"use client";

import { registerSchema } from "@/schema/authSchema";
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
  LuUser,
} from "react-icons/lu";
import z from "zod";

type RegisterFormData = z.infer<typeof registerSchema>;

const page = () => {
  const [isVisible, setIsVisible] = useState<Boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterFormData> = (data) => {
    console.log(data);
  };

  return (
    <form className="fieldset" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="font-bold text-xl">নতুন একাউন্ট তৈরি করুন</h1>
      <p className="opacity-80">আপনার তথ্য দিয়ে একাউন্ট নিবন্ধন করুন</p>

      <label className="label">নাম</label>
      <label className={`input ${errors.name && "input-error"}`}>
        <LuUser className="opacity-50 h-[1em]" />
        <input type="text" placeholder="মোঃ আবু বকর" {...register("name")} />
      </label>

      {errors.name && <p className="text-error">{errors.name.message}</p>}
      <label className="label">ফোন</label>
      <label className={`input ${errors.phone && "input-error"}`}>
        <span className="label">+88</span>
        <input type="tel" placeholder="01700000000" {...register("phone")} />
      </label>

      {errors.phone && <p className="text-error">{errors.phone.message}</p>}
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
      <button type="submit" className="btn btn-main-primary mt-4">
        নিবন্ধন <LuChevronRight />
      </button>
      <p className="text-center">
        একাউন্ট আছে?{" "}
        <Link href="/login" className="link link-info link-hover">
          লগিন করুন
        </Link>
      </p>
    </form>
  );
};

export default page;
