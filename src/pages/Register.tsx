import Button from "../components/Button";
import Input from "../components/Input";

const Register = () => {
  return (
    <div className="min-h-screen py-20 bg-BG_LIGHT dark:bg-BG_DARK">
      <div className="w-11/12 p-8 mx-auto rounded-md shadow-lg bg-WHITE dark:bg-DARK_GREY sm:w-3/4 md:w-1/2 ">
        <div className="mb-5 space-y-2 text-center">
          <h2 className="text-xl font-bold md:text-2xl text-BLACK dark:text-WHITE">
            Sign up
          </h2>
          <p className="text-base text-BLACK dark:text-WHITE">
            Already have an account?{" "}
            <a
              className="text-MEDIUM_GREY dark:text-MAIN_PURPLE hover:underline"
              href="#"
            >
              Sign in here
            </a>
          </p>
        </div>
        <form>
          <div className="flex flex-col items-start w-full mb-3 space-y-3 sm:space-y-0 sm:space-x-2 sm:items-center sm:flex-row">
            <Input
              label="First Name"
              name="firstName"
              placeholder="Enter First Name"
            />
            <Input
              label="Last Name"
              name="lastName"
              placeholder="Enter Last Name"
            />
          </div>
          <div className="mb-5 space-y-3">
            <Input label="Email" name="email" placeholder="Enter email" />
            <Input
              label="Password"
              name="password"
              placeholder="Enter password"
            />
            <Input
              label="Confirm Password"
              name="confirmPassword"
              placeholder="Enter password"
            />
          </div>

          <Button
            variant="primary"
            size="large"
            onClick={() => console.log("Loggin in")}
          >
            Sign up
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Register;
