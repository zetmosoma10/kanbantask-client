import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-BG_LIGHT dark:bg-BG_DARK min-h-screen">
      <div className="max-w-[50rem] flex flex-col mx-auto size-full">
        <main className="flex flex-col items-center">
          <div className="px-4 py-10 text-center sm:px-6 lg:px-8">
            <h1 className="block font-bold text-BLACK text-7xl sm:text-9xl dark:text-WHITE">
              404
            </h1>
            <p className="mt-3 text-MEDIUM_GREY">Oops, something went wrong.</p>
            <p className="text-MEDIUM_GREY mb-4">
              Sorry, we couldn't find your page.
            </p>

            <Button
              size="small"
              variant="primary"
              type="button"
              onClick={() => navigate("/")}
              className="flex items-center justify-center space-x-2 max-w-[10rem] rounded-md place-self-center"
            >
              <svg
                className="shrink-0 size-4"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>Back to Home</span>
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default NotFoundPage;
