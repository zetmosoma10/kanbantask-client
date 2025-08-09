import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import type { LoginRequestType } from "../types/authTypes";
import { toast } from "react-toastify";
import Input from "../components/Input";
import Button from "./../components/Button";
import loginSchema from "../schemas/loginSchema";
import useLogin from "../hooks/useLogin";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import axios from "axios";

type FormData = z.infer<typeof loginSchema>;

const Login = () => {
  const [expectedError, setExpectedError] = useState("");
  const [searchParams] = useSearchParams();
  const [errorMsg, setErrorMsg] = useState(() => searchParams.get("message"));
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(loginSchema) });

  const { mutate, isPending } = useLogin();

  const onSubmit = (data: LoginRequestType) => {
    setErrorMsg("");

    mutate(data, {
      onSuccess: (data) => {
        // * REDIRECT TO HOME
        navigate("/", { replace: true });
      },
      onError: (error) => {
        if (axios.isAxiosError(error)) {
          if (
            error.response &&
            error.response.status >= 400 &&
            error.response.status < 500
          ) {
            setExpectedError(error.response.data.message);
          } else if (error.response && error.response.status >= 500) {
            toast.error(error.response.data.message);
          }
        }
      },
    });
  };

  return (
    <div className="h-screen pt-20 bg-BG_LIGHT  dark:bg-BG_DARK">
      <div className="w-11/12 p-8 mx-auto rounded-md shadow-lg bg-WHITE dark:bg-DARK_GREY sm:w-3/4 md:w-1/2 lg:w-1/3">
        <div className="mb-4 space-y-2 text-center">
          <h2 className="text-xl font-bold md:text-2xl text-BLACK dark:text-WHITE">
            Sign in
          </h2>
          <p className="text-base text-BLACK dark:text-WHITE">
            Don't have account yet?{" "}
            <Link
              className="text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              to="/register"
            >
              Sign up here
            </Link>
          </p>
        </div>

        {/* Error Message */}
        {expectedError && <ErrorMessage message={expectedError} />}

        {/* REDIRECT ERROR MESSAGE */}
        {errorMsg && <ErrorMessage message={errorMsg} />}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <Input
              register={register("email")}
              error={errors.email?.message}
              id="email"
              type="email"
              label="Email"
              placeholder="Enter email"
            />
            <Input
              register={register("password")}
              error={errors.password?.message}
              id="password"
              type="password"
              label="Password"
              placeholder="Enter password"
            />
          </div>
          <div className="mt-2 mb-4 text-end">
            <Link
              className="text-sm text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              to="/forgot-password"
            >
              Forgot password?
            </Link>
          </div>
          <Button disabled={isPending} variant="primary" size="large">
            {isPending ? <LoadingSpinner /> : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
