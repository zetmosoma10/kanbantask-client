import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaUserCircle } from "react-icons/fa";
import { IoChevronBack } from "react-icons/io5";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import useStore from "../store/store";
import dayjs from "dayjs";
import Button from "../components/Button";
import useDeleteAccount from "../hooks/useDeleteAccount";
import Modal from "./../components/Modals/Modal";
import deleteAccountSchema from "../schemas/deleteAccountSchema";
import axios from "axios";
import Input from "../components/Input";
import ErrorMessage from "../components/ErrorMessage";
import useUpdateProfileImage from "../hooks/useUpdateProfileImage";

type FormData = z.infer<typeof deleteAccountSchema>;

const Profile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const navigate = useNavigate();
  const user = useStore((s) => s.user);
  const userUser = useStore((s) => s.setUser);
  const logout = useStore((s) => s.logout);
  const [expectedErrorOnDeleteAccount, setExpectedErrorOnDeleteAccount] =
    useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(deleteAccountSchema) });

  // * MODAL HANDLERS
  const onOpenModal = () => {
    setIsModalOpen(true);
  };

  const onCloseModal = () => {
    setIsModalOpen(false);
  };

  // * DELETE ACCOUNT
  const { mutate: onDeleteMutation, isPending: isDeletePending } =
    useDeleteAccount();

  const onDeleteAccount = (data: FormData) => {
    setExpectedErrorOnDeleteAccount("");

    onDeleteMutation(data.password, {
      onSuccess: () => {
        onCloseModal();
        logout();
        localStorage.removeItem("kanban_token");
        navigate("/login", { replace: true });
      },
      onError: (error) => {
        if (axios.isAxiosError(error)) {
          if (
            error.response &&
            error.response.status >= 400 &&
            error.response.status < 500
          ) {
            setExpectedErrorOnDeleteAccount(error.response.data.message);
          } else if (error.response && error.response.status >= 500) {
            toast.error(error.response.data.message);
          }
        }
      },
    });
  };

  // * LOAD IMAGE FILE
  const onFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const file = event.target.files?.[0];
      if (!file) return;

      // ! VALIDATE TYPE FILE
      if (!file.type.startsWith("image/")) {
        toast.error("Please select valid image file.");
        return;
      }

      // ! VALIDATE IMAGE SIZE (e.g 4MB limit)
      const MAX_SIZE_MB = 4;
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        toast.error(`File size should be less than ${MAX_SIZE_MB}MB.`);
        return;
      }

      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    if (user?.imageUrl) {
      setImagePreview(user.imageUrl);
    }
  }, [user]);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // * UPLOAD IMAGE TO SERVER
  const { mutate } = useUpdateProfileImage();

  const onSubmitImage = () => {
    if (!imageFile) {
      toast.error("Please select an image first");
      return;
    }

    try {
      mutate(imageFile, {
        onSuccess: (data) => {
          toast.success("Image uploaded successfully");
          if (data?.results) {
            userUser(data.results);
          }
        },
        onError: (error) => {
          console.error(error);
          toast.error("Error uploading image");
        },
      });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while uploading");
    }
  };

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
          <Button
            onClick={onOpenModal}
            size="small"
            variant="danger"
            className="px-5 w-[180px]"
          >
            Delete Account
          </Button>
        </div>

        <div className="mt-10 bg-WHITE rounded-lg shadow-lg dark:bg-DARK_GREY border border-LINE_LIGHT dark:border-LINE_GREY">
          <div className="p-6 text-center md:text-left md:flex md:items-start md:gap-x-6 ">
            <div className="overflow-hidden rounded-full size-[140px] sm:size-[140px] mx-auto md:mx-0">
              {imagePreview ? (
                <img
                  className="inline-block object-cover w-full rounded-full"
                  src={imagePreview}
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

              <div className="mt-3 ">
                <input
                  type="file"
                  accept="image/*"
                  className="inline-block w-full "
                  onChange={onFileSelect}
                />
                <button
                  onClick={onSubmitImage}
                  className="px-4 w-[130px] py-2 mt-3 text-sm capitalize bg-MAIN_PURPLE text-WHITE disabled:bg-opacity-50 disabled:cursor-wait rounded-3xl hover:bg-opacity-80 active:scale-105"
                >
                  upload image
                </button>
                {user?.imageUrl && (
                  <button className="px-4 py-2 w-[130px] mt-2 ml-2 text-sm capitalize bg-gray-700 text-gray-50 disabled:bg-gray-400 disabled:cursor-wait rounded-3xl hover:bg-gray-500 active:scale-105">
                    delete image
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={onCloseModal}>
          <form onSubmit={handleSubmit(onDeleteAccount)} className="p-5">
            <h3 className="font-bold text-xl md:text-2xl leading-[-0.5] text-RED dark:text-RED">
              Confirm Deletion
            </h3>
            <p className="mt-2 mb-4 text-sm text-MEDIUM_GREY dark:text-WHITE">
              Are you sure you want to delete the account ? This action cannot
              be undone.
            </p>
            {expectedErrorOnDeleteAccount && (
              <ErrorMessage message={expectedErrorOnDeleteAccount} />
            )}
            <Input
              type="password"
              id="password"
              label="Password"
              register={register("password")}
              error={errors.password?.message}
              // autoFocus={true}
            />
            <div className="flex items-center justify-end mt-5 gap-x-2">
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={onCloseModal}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="small"
                type="submit"
                disabled={isDeletePending}
              >
                {isDeletePending ? "Deleting..." : "Delete"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default Profile;
