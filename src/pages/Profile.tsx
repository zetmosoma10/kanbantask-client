import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { IoChevronBack } from "react-icons/io5";
import useStore from "../store/store";
import dayjs from "dayjs";
import Button from "../components/Button";

const Profile = () => {
  const navigate = useNavigate();
  const user = useStore((s) => s.user);

  return (
    <div className=" bg-BG_LIGHT dark:bg-BG_DARK  min-h-screen ">
      <div className="w-[95%] mx-auto ">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center my-10 text-base font-semibold text-MEDIUM_GREY gap-x-2 hover:underline"
          >
            <IoChevronBack className="text-MAIN_PURPLE" />
            <span>Go back</span>
          </button>
          <Button size="small" variant="danger" className="px-[20px]">
            Delete Account
          </Button>
        </div>

        <div className="mt-10 bg-WHITE rounded-lg shadow-lg dark:bg-DARK_GREY border border-LINE_LIGHT dark:border-LINE_GREY">
          <div className="p-6 text-center md:text-left md:flex md:items-start md:gap-x-6 ">
            <div className="overflow-hidden rounded-full size-[140px] sm:size-[140px] mx-auto md:mx-0">
              {user?.imageUrl ? (
                <img
                  className="inline-block object-cover w-full rounded-full"
                  src={user?.imageUrl}
                  alt="Avatar"
                ></img>
              ) : (
                <FaUserCircle className=" inline-block w-full text-MEDIUM_GREY size-[140px] sm:size-[140px]" />
              )}
            </div>
            <div>
              <div className="mt-5 border-b md:mt-0 border-b-LINE_LIGHT dark:border-b-LINE_GREY">
                <h3 className="text-xl font-semibold sm:text-2xl text-BLACK dark:text-WHITE">
                  {user?.firstName} {user?.lastName}
                </h3>
              </div>
              <div className="mt-2">
                <p className="text-sm text-BLACK dark:text-WHITE sm:text-base ">
                  Email:{" "}
                  <a
                    href={`mailto:${user?.email}`}
                    className="font-medium text-MAIN_PURPLE decoration-2 hover:underline focus:outline-none focus:underline"
                  >
                    {user?.email}
                  </a>
                </p>
                <p className="text-sm text-BLACK dark:text-WHITE sm:text-base ">
                  Account Created:{" "}
                  <span className="font-medium">
                    {dayjs(user?.createdAt).format("DD MMM, YYYY")}
                  </span>
                </p>
              </div>
              <form className="mt-3 ">
                <input
                  type="file"
                  accept="image/*"
                  className="inline-block w-full "
                />
                <button
                  type="submit"
                  className="px-4 w-[130px] py-2 mt-3 text-sm capitalize bg-MAIN_PURPLE text-WHITE disabled:bg-opacity-50 disabled:cursor-wait rounded-3xl hover:bg-opacity-80 active:scale-105"
                >
                  upload image
                </button>
                {user?.imageUrl && (
                  <button
                    type="button"
                    className="px-4 py-2 w-[130px] mt-2 ml-2 text-sm capitalize bg-gray-700 text-gray-50 disabled:bg-gray-400 disabled:cursor-wait rounded-3xl hover:bg-gray-500 active:scale-105"
                  >
                    delete image
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
