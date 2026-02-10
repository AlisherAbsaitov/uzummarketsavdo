import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaRegEye, FaEyeSlash } from "react-icons/fa";
import { useStore } from "../store/zustand";
import { toast } from "react-toastify";
export default function SignUp() {
  const [isClosePassword, setIsClosePassword] = useState(false);
  const setIsLogin = useStore((state) => state.setIsLogin);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const yuborish = (data) => {
    console.log(watch("password"));
    setIsLogin(true);
    toast.success("Mufaqqiyatli ro'yhatdan o'tdingiz!");
  };
  return (
    <React.Fragment>
      <div className="w-full h-screen flex justify-center items-center bg-[#3733336c] ">
        <form
          onSubmit={handleSubmit(yuborish)}
          className="w-100 flex flex-col gap-5 bg-blue-500 rounded-2xl p-5"
        >
          <label className="flex flex-col gap-2 relative">
            Name:
            <input
              {...register("name", {
                required: "Bo'sh joy qolmasin",
                minLength: {
                  value: 5,
                  message: "Kamida 5 ta harfdan iborat bo'lsin",
                },
              })}
              className="border-2 rounded-[5px] px-2 py-1"
              type="text"
              placeholder="Ismingizni kiriting..."
            />
            {errors.name ? (
              <span className="text-red-500 absolute left-0 -bottom-4 text-[12px]">
                {errors.name.message}
              </span>
            ) : (
              ""
            )}
          </label>
          <label className="flex flex-col gap-2 relative">
            Age:
            <input
              {...register("age", {
                required: "Bo'sh joy qolmasin",
                pattern: {
                  value: /^[0-9]+$/,
                  message: "Faqat son kiriting!",
                },
                min: {
                  value: 16,
                  message: "Yoshingiz tog'ri kelmaydi!",
                },
              })}
              className="border-2 rounded-[5px] px-2 py-1"
              type="number"
              placeholder="Yoshingizni kiriting..."
            />
            {errors.age ? (
              <span className="text-red-500 absolute left-0 -bottom-4 text-[12px]">
                {errors.age.message}
              </span>
            ) : (
              ""
            )}
          </label>
          <label className="flex flex-col gap-2 relative">
            Email:
            <input
              {...register("email", {
                required: "Bo'sh joy qolmasin",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                  message: "Tog'ri formatda kiriting!",
                },
              })}
              className="border-2 rounded-[5px] px-2 py-1"
              type="text"
              placeholder="Emailingizni kiriting..."
            />
            {errors.email ? (
              <span className="text-red-500 absolute left-0 -bottom-4 text-[12px]">
                {errors.email.message}
              </span>
            ) : (
              ""
            )}
          </label>
          <label className="flex flex-col gap-2 relative">
            Password:
            <input
              {...register("password", {
                required: "Bo'sh joy qolmasin",
                minLength: {
                  value: 8,
                  message: "Kamida 8 ta qiymatdan iborat bo'lsin",
                },
                maxLength: {
                  value: 16,
                  message: "Ko'pi bilan 16 ta qiymatdan oshmasin!",
                },
              })}
              className="border-2 rounded-[5px] px-2 py-1"
              type={isClosePassword ? "text" : "password"}
              placeholder="Passwordingizni kiriting..."
            />
            {isClosePassword ? (
              <FaEyeSlash
                className="absolute right-2 bottom-2.5"
                onClick={() => setIsClosePassword(false)}
              />
            ) : (
              <FaRegEye
                className="absolute right-2 bottom-2.5"
                onClick={() => setIsClosePassword(true)}
              />
            )}
            {errors.password ? (
              <span className="text-red-500 absolute left-0 -bottom-4 text-[12px]">
                {errors.password.message}
              </span>
            ) : (
              ""
            )}
          </label>
          <label className="flex flex-col gap-2 relative">
            Confirm Password:
            <input
              {...register("confirm_password", {
                required: "Bo'sh joy qolmasin",
                minLength: {
                  value: 8,
                  message: "Kamida 8 ta qiymatdan iborat bo'lsin",
                },
                maxLength: {
                  value: 16,
                  message: "Ko'pi bilan 16 ta qiymatdan oshmasin!",
                },
                validate: (value) => {
                  return value != watch("password")
                    ? "Parol bir xil emas"
                    : true;
                },
              })}
              className="border-2 rounded-[5px] px-2 py-1"
              type="password"
              placeholder="Confirm passwordingizni kiriting..."
            />
            {errors.confirm_password ? (
              <span className="text-red-500 absolute left-0 -bottom-4 text-[12px]">
                {errors.confirm_password.message}
              </span>
            ) : (
              ""
            )}
          </label>
          <button className="bg-green-500 py-2 rounded-[5px]">Yuborish</button>
        </form>
      </div>
    </React.Fragment>
  );
}
