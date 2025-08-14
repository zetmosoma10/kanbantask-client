import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { User } from "../types/User";
import { toast } from "react-toastify";
import Button from "../components/Button";
import Input from "../components/Input";
import registerSchema from "../schemas/registerSchema";
import useRegister from "../hooks/useRegister";
import axios from "axios";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";

type FormData = z.infer<typeof registerSchema>;

const Register = () => {
  const [expectedError, setExpectedError] = useState("");
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate, isPending } = useRegister();

  const onSubmit = (
    data: Pick<User, "email" | "firstName" | "lastName" | "password">
  ) => {
    mutate(data, {
      onSuccess: (_data) => {
        // * REDIRECT USER TO HOME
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
    <div className="min-h-screen py-20 bg-BG_LIGHT dark:bg-BG_DARK">
      <div className="w-11/12 p-8 mx-auto rounded-md shadow-lg bg-WHITE dark:bg-DARK_GREY sm:w-3/4 md:w-1/2 ">
        <div className="mb-4 space-y-2 text-center">
          <h2 className="text-xl font-bold md:text-2xl text-BLACK dark:text-WHITE">
            Sign up
          </h2>
          <p className="text-base text-BLACK dark:text-WHITE">
            Already have an account?{" "}
            <Link
              className="text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              to="/login"
            >
              Sign in here
            </Link>
          </p>
        </div>

        {/* Error Message */}
        {expectedError && <ErrorMessage message={expectedError} />}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col items-start w-full mb-3 space-y-3 sm:space-y-0 sm:space-x-2 sm:flex-row">
            <Input
              register={register("firstName")}
              error={errors.firstName?.message}
              id="firstName"
              label="First Name"
              placeholder="Enter First Name"
            />
            <Input
              register={register("lastName")}
              error={errors.lastName?.message}
              id="lastName"
              label="Last Name"
              placeholder="Enter Last Name"
            />
          </div>
          <div className="mb-5 space-y-3">
            <Input
              register={register("email")}
              error={errors.email?.message}
              id="email"
              label="Email"
              type="email"
              placeholder="Enter email"
            />
            <Input
              register={register("password")}
              error={errors.password?.message}
              id="password"
              label="Password"
              type="password"
              placeholder="Enter password"
            />
            <Input
              register={register("confirmPassword")}
              error={errors.confirmPassword?.message}
              id="confirmPassword"
              label="Confirm Password"
              type="password"
              placeholder="Enter password"
            />
          </div>

          <Button disabled={isPending} variant="primary" size="large">
            {isPending ? <LoadingSpinner /> : "Sign up"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Register;
