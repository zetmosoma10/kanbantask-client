import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldValues } from "react-hook-form";
import Button from "../components/Button";
import Input from "../components/Input";
import resetPasswordSchema from "../schemas/resetPasswordSchema";

type FormData = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = (data: FieldValues) => {
    console.log(data);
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

          <Button variant="primary" size="large">
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
