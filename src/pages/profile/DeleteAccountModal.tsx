import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../components/Button";
import ErrorMessage from "../../components/ErrorMessage";
import Input from "../../components/Input";
import Modal from "../../components/Modals/Modal";
import useDeleteAccount from "../../hooks/useDeleteAccount";
import useStore from "../../store/store";
import axios from "axios";
import deleteAccountSchema from "../../schemas/deleteAccountSchema";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type FormData = z.infer<typeof deleteAccountSchema>;

const DeleteAccountModal = ({ isOpen, onClose }: Props) => {
  const [errMessage, setErrMessage] = useState("");
  const navigate = useNavigate();
  const { logout } = useStore();

  // * REACT_HOOK_FORM
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(deleteAccountSchema) });

  // * DELETE ACCOUNT
  const { mutate, isPending } = useDeleteAccount();

  const onDeleteAccount = (data: FormData) => {
    setErrMessage("");

    mutate(data.password, {
      onSuccess: () => {
        onClose();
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
            setErrMessage(error.response.data.message);
          } else if (error.response && error.response.status >= 500) {
            toast.error(error.response.data.message);
          }
        }
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit(onDeleteAccount)} className="p-5">
        <h3 className="font-bold text-xl md:text-2xl leading-[-0.5] text-RED dark:text-RED">
          Confirm Deletion
        </h3>
        <p className="mt-2 mb-4 text-sm text-MEDIUM_GREY dark:text-WHITE">
          Are you sure you want to delete the account ? This action cannot be
          undone.
        </p>
        {errMessage && <ErrorMessage message={errMessage} />}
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
            disabled={isPending}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="small"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default DeleteAccountModal;
