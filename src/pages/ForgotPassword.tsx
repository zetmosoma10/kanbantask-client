import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Button from "../components/Button";
import Input from "../components/Input";
import forgotPasswordSchema from "../schemas/forgotPasswordSchema";
import useForgotPassword from "../hooks/useForgotPassword";
import axios from "axios";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";

type FormData = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = () => {
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(forgotPasswordSchema) });

  const [expectedError, setExpectedError] = useState("");
  const { mutate, isPending } = useForgotPassword();

  const onSubmit = (data: FormData) => {
    setExpectedError("");

    mutate(data.email, {
      onSuccess: (data) => {
        reset()
        toast.success(data.message)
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
    <div className="h-screen pt-20 bg-BG_LIGHT dark:bg-BG_DARK">
      <div className="w-11/12 p-8 mx-auto rounded-md shadow-lg bg-WHITE dark:bg-DARK_GREY sm:w-3/4 md:w-1/2 lg:w-1/3">
        <div className="mb-5 space-y-2 text-center">
          <h2 className="text-xl font-bold md:text-2xl text-BLACK dark:text-WHITE">
            Forgot Password?
          </h2>
          <p className="text-base text-BLACK dark:text-WHITE">
            Remember your password?{" "}
            <Link
              className="text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              to="/login"
            >
              Sign in here
            </Link>
          </p>
        </div>

        {expectedError && <ErrorMessage message={expectedError} />}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-5">
            <Input
              register={register("email")}
              error={errors.email?.message}
              id="email"
              label="Email"
              type="email"
              placeholder="Enter email"
            />
          </div>

          <Button disabled={isPending} variant="primary" size="large">
            {isPending ? <LoadingSpinner /> : "Reset Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
