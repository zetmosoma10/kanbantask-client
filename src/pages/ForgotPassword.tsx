import Button from "../components/Button";
import Input from "../components/Input";

const ForgotPassword = () => {
  return (
    <div className="h-screen pt-20 bg-BG_LIGHT dark:bg-BG_DARK">
      <div className="w-11/12 p-8 mx-auto rounded-md shadow-lg bg-WHITE dark:bg-DARK_GREY sm:w-3/4 md:w-1/2 lg:w-1/3">
        <div className="mb-5 space-y-2 text-center">
          <h2 className="text-xl font-bold md:text-2xl text-BLACK dark:text-WHITE">
            Forgot Password?
          </h2>
          <p className="text-base text-BLACK dark:text-WHITE">
            Remember your password?{" "}
            <a
              className="text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              href="#"
            >
              Sign in here
            </a>
          </p>
        </div>
        <form>
          <div className="mb-5">
            <Input label="Email" name="email" placeholder="Enter email" />
          </div>

          <Button
            variant="primary"
            size="large"
            onClick={() => console.log("Loggin in")}
          >
            Reset Password
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
