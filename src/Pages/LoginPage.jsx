import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../Context/userAuthContent";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
export default function LoginPage() {
  const { dispatch, Validate, isLoggedIn } = AuthContext();
  const navigate = useNavigate();
  const {
    reset,
    register,
    handleSubmit,
    formState: { isSubmitSuccessful, isSubmitted, isSubmitting, errors },
  } = useForm();

  useEffect(() => {
    if (isSubmitSuccessful && isLoggedIn) navigate("/");
  });

  console.log(isLoggedIn);

  return (
    <div className="bg-background font-secondary flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log(data);
          if (Validate(data.email, +data.password)) {
            console.log(true);
            dispatch({ type: "setUser", payload: true });
          }
        })}
        className="w-full  max-w-150"
      >
        <div className="flex flex-col gap-4 w-full">
          <div>
            <label className="font-semibold text-2xl block" htmlFor="email">
              Email
            </label>
            <input
              defaultValue="test@gmail.com"
              placeholder="enter email"
              className="bg-white mt-2 w-full shadow-primary-s rounded-lg p-4"
              type="email"
              {...register("email", { required: "email is required" })}
            />
          </div>
          <div>
            <label className="font-semibold text-2xl block" htmlFor="password">
              Password
            </label>
            <input
              className="bg-white mt-2 shadow-primary-s w-full rounded-lg p-4"
              type="password"
              placeholder="password"
              defaultValue="12345"
              {...register("password", { required: "email is required" })}
            />
          </div>
          <div>
            <button
              disabled={isSubmitting}
              className="bg-primary w-30 text-white font-semibold p-4 rounded-lg shadow-primary-s"
            >
              {isSubmitting ? <ClipLoader color="white" size={25} /> : "Submit"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
