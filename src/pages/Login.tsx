import Input from "../components/Input";
import Button from "./../components/Button";

const Login = () => {
  return (
    <div className="bg-BG_LIGHT dark:bg-BG_DARK h-screen pt-20">
      <div className=" bg-WHITE dark:bg-DARK_GREY rounded-md shadow-lg p-8 w-11/12 mx-auto sm:w-3/4 md:w-1/2 lg:w-1/3 ">
        <div className="text-center mb-5 space-y-2">
          <h2 className="text-xl md:text-2xl font-bold text-BLACK dark:text-WHITE">
            Sign in
          </h2>
          <p className="text-base text-BLACK dark:text-WHITE">
            Don't have account yet?{" "}
            <a className="text-MEDIUM_GREY hover:underline" href="#">
              Sign up here
            </a>
          </p>
        </div>
        <form>
          <div className="space-y-4">
            <Input label="Email" name="email" placeholder="Enter email" />
            <Input
              label="Password"
              name="password"
              placeholder="Enter password"
            />
          </div>
          <div className="mt-2 mb-4 text-end">
            <a className="text-sm text-MEDIUM_GREY hover:underline" href="#">
              Forgot password?
            </a>
          </div>
          <Button
            variant="primary"
            size="large"
            onClick={() => console.log("Loggin in")}
          >
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
