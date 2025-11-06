import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoChevronBack } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useGetCurrentUser from "../../hooks/useGetCurrentUser";
import Avatar from "./Avatar";
import Input from "../../components/Input";
import updateUserSchema from "../../schemas/updateUserSchema";
import dayjs from "dayjs";
import Button from "../../components/Button";
import DeleteAccountModal from "./DeleteAccountModal";

type FormData = z.infer<typeof updateUserSchema>;

const ProfilePage = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(false);

  // * TANSTACK HOOKS
  const { data, isLoading } = useGetCurrentUser();
  const user = data?.results;

  // * REACT-HOOK-FORM
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: {
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.email,
      joined: dayjs(user?.createdAt).format("DD MMM YYYY") || undefined,
    },
  });

  return (
    <div className="min-h-screen px-4 pb-11 max-container bg-BG_LIGHT  dark:bg-BG_DARK ">
      {/* DELETE MODAL */}
      {isModalOpen && (
        <DeleteAccountModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <button
        onClick={() => navigate(-1)}
        className="flex items-center py-10 text-base font-semibold text-MEDIUM_GREY gap-x-2 hover:underline"
      >
        <IoChevronBack className="text-MAIN_PURPLE" />
        <span>Go back</span>
      </button>
      <div className="max-w-3xl p-8 mx-auto bg-WHITE dark:bg-DARK_GREY shadow-lg rounded-2xl">
        {/* Header */}
        <Avatar />

        {/* Info Section */}
        <form className="mt-8">
          <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2 mb-3">
            <Input
              id="firstName"
              label="FirstName"
              placeholder="e.g John"
              disabled={!editing}
              register={register("firstName")}
              error={errors.firstName?.message}
            />
            <Input
              id="lastName"
              label="LastName"
              placeholder="e.g Doe"
              disabled={!editing}
              register={register("lastName")}
              error={errors.lastName?.message}
            />
          </div>
          <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2 mb-7">
            <Input
              id="email"
              label="Email"
              placeholder="e.g johndoe@gmail.com"
              disabled={!editing}
              register={register("email")}
              error={errors.email?.message}
            />

            <Input
              id="joined"
              label="Joined"
              placeholder="e.g March 25"
              disabled={true}
              register={register("joined")}
              error={errors.joined?.message}
            />
          </div>

          {/* Buttons Section */}
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            {!editing ? (
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button variant="primary" size="small" type="submit">
                  Save Changes
                </Button>
                <Button
                  variant="secondary"
                  size="small"
                  type="button"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
              </>
            )}

            <Button
              variant="danger"
              size="small"
              type="button"
              onClick={() => setIsModalOpen(true)}
            >
              Delete Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
