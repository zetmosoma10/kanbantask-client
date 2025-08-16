import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaUserCircle } from "react-icons/fa";
import { IoChevronBack } from "react-icons/io5";
import { z } from "zod";
import { useQueryClient } from "@tanstack/react-query";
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
import useDeleteProfileImage from "../hooks/useDeleteProfileImage";
import useGetCurrentUser from "../hooks/useGetCurrentUser";

type FormData = z.infer<typeof deleteAccountSchema>;

const Profile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const navigate = useNavigate();
  const setUser = useStore((s) => s.setUser);
  const logout = useStore((s) => s.logout);
  const queryClient = useQueryClient();
  const { data, error } = useGetCurrentUser();
  const [expectedErrorOnDeleteAccount, setExpectedErrorOnDeleteAccount] =
    useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(deleteAccountSchema) });

  // * UPDATE GLOBAL STATE USER
  setUser(data?.results);

  // * UNAUTHORIZE ERROR
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      localStorage.removeItem("kanban_token");
      queryClient.clear();
      navigate("/login", { replace: true });
    }
  }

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
      const MAX_SIZE_MB = 10;
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        toast.error(`File size should be less than ${MAX_SIZE_MB}MB.`);
        return;
      }

      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    if (data?.results?.imageUrl) {
      setImagePreview(data.results.imageUrl);
    } else {
      setImagePreview("");
    }
  }, [data?.results]);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // * UPLOAD IMAGE TO SERVER
  const { mutate: uploadMutation } = useUpdateProfileImage();

  const onSubmitImage = () => {
    if (!imageFile) {
      toast.error("Please select an image first");
      return;
    }

    try {
      uploadMutation(imageFile);
    } catch (err) {
      toast.error("Something went wrong while uploading");
    }
  };

  // * DELETE IMAGE FROM CLOUD
  const { mutate: deleteMutation } = useDeleteProfileImage();

  return (
    <div className="min-h-screen bg-BG_LIGHT dark:bg-BG_DARK">
      <div className="w-[95%] mx-auto ">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center my-10 text-base font-semibold text-MEDIUM_GREY gap-x-2 hover:underline"
          >
            <IoChevronBack className="text-MAIN_PURPLE" />
            <span>Go back</span>
          </button>
          <div>
            <Button
              onClick={onOpenModal}
              size="small"
              variant="danger"
              className="w-auto px-5"
            >
              Delete Account
            </Button>
          </div>
        </div>

        <div className="mt-10 border rounded-lg shadow-lg bg-WHITE dark:bg-DARK_GREY border-LINE_LIGHT dark:border-LINE_GREY">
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
                  {data?.results?.firstName} {data?.results?.lastName}
                </h3>
              </div>
              <div className="mt-2">
                <p className="text-sm text-BLACK dark:text-WHITE sm:text-base ">
                  Email:{" "}
                  <a
                    href={`mailto:${data?.results?.email}`}
                    className="font-medium text-MAIN_PURPLE decoration-2 hover:underline focus:outline-none focus:underline"
                  >
                    {data?.results?.email}
                  </a>
                </p>
                <p className="text-sm text-BLACK dark:text-WHITE sm:text-base ">
                  Account Created:{" "}
                  <span className="font-medium">
                    {dayjs(data?.results?.createdAt).format("DD MMM, YYYY")}
                  </span>
                </p>
              </div>

              <div className="mt-3 ">
                <input
                  type="file"
                  accept="image/*"
                  className="inline-block w-full file:border-none file:rounded-md file:cursor-pointer file:active:scale-95 file:bg-MAIN_PURPLE file:dark:bg-WHITE file:bg-opacity-10  file:text-MAIN_PURPLE file:hover:bg-opacity-45 file:dark:hover:bg-WHITE"
                  onChange={onFileSelect}
                />
                <button
                  onClick={onSubmitImage}
                  className="px-4 w-[130px] py-2 mt-3 text-sm capitalize bg-MAIN_PURPLE text-WHITE disabled:bg-opacity-50 disabled:cursor-wait rounded-3xl hover:bg-opacity-80 active:scale-105"
                >
                  upload image
                </button>
                {data?.results?.imageUrl && (
                  <button
                    onClick={() => {
                      deleteMutation();
                    }}
                    className="px-4 py-2 w-[130px] mt-2 ml-2 text-sm capitalize  rounded-3xl active:scale-105 bg-MAIN_PURPLE dark:bg-WHITE bg-opacity-10  text-MAIN_PURPLE hover:bg-opacity-45 dark:hover:bg-WHITE focus:ring-gray-500"
                  >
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
