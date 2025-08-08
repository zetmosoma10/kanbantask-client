import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Button from "../components/Button";
import Input from "../components/Input";
import resetPasswordSchema from "../schemas/resetPasswordSchema";
import useResetPassword from "../hooks/useResetPassword";
import LoadingSpinner from "../components/LoadingSpinner";
import axios from "axios";
import ErrorMessage from "../components/ErrorMessage";
import useStore from "../store/store";

type FormData = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
  const [expectedError, setExpectedError] = useState("");
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const { mutate, isPending } = useResetPassword();
  const [searchParams] = useSearchParams();
  const setUser = useStore((s) => s.setUser);
  const setToken = useStore((s) => s.setToken);
  const id = searchParams.get("id");
  const token = searchParams.get("token");

  const onSubmit = (data: FormData) => {
    setExpectedError("");

    const payload = {
      id,
      token,
      password: data.password,
    };

    mutate(payload, {
      onSuccess: (data) => {
        toast.success("Password changed successfully");
        if (data.token) {
          localStorage.setItem("kanban_token", data.token);
          setToken(data.token);
        }
        setUser(data.results);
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
            Reset Password
          </h2>
          <p className="text-base text-MEDIUM_GREY">
            Please enter your new password
          </p>
        </div>

        {expectedError && <ErrorMessage message={expectedError} />}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-5 space-y-4">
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
            {isPending ? <LoadingSpinner /> : "Submit"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
