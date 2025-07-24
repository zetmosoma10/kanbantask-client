import Button from "../components/Button";
import Input from "../components/Input";

const ResetPassword = () => {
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
        <form>
          <div className="mb-5 space-y-4">
            <Input
              label="Password"
              name="password"
              placeholder="Enter new password"
            />
            <Input
              label="Confirm Password"
              name="confirmPassword"
              placeholder="Enter new Password"
            />
          </div>

          <Button
            variant="primary"
            size="large"
            onClick={() => console.log("Loggin in")}
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
