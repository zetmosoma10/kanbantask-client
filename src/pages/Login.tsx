import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { LoginPayload } from "../types/authTypes";
import Input from "../components/Input";
import Button from "./../components/Button";
import loginSchema from "../schemas/loginSchema";
import useLogin from "../hooks/useLogin";
import LoadingSpinner from "../components/LoadingSpinner";

type FormData = z.infer<typeof loginSchema>;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(loginSchema) });

  const { mutate, isPending } = useLogin();

  const onSubmit = (data: LoginPayload) => {
    mutate(data);
  };

  return (
    <div className="h-screen pt-20 bg-BG_LIGHT dark:bg-BG_DARK">
      <div className="w-11/12 p-8 mx-auto rounded-md shadow-lg bg-WHITE dark:bg-DARK_GREY sm:w-3/4 md:w-1/2 lg:w-1/3">
        <div className="mb-5 space-y-2 text-center">
          <h2 className="text-xl font-bold md:text-2xl text-BLACK dark:text-WHITE">
            Sign in
          </h2>
          <p className="text-base text-BLACK dark:text-WHITE">
            Don't have account yet?{" "}
            <a
              className="text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              href="#"
            >
              Sign up here
            </a>
          </p>
        </div>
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
            <a
              className="text-sm text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              href="#"
            >
              Forgot password?
            </a>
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

// {isPending ? (
//   <div
//     className="animate-spin inline-block size-6 border-[3px] border-current border-t-transparent text-gray-50 rounded-full "
//     role="status"
//     aria-label="loading"
//   >
//     <span className="sr-only">Loading...</span>
//   </div>
// ) : (
//   "Sign in"
// )}
