import { useState } from "react";
import { toast } from "react-toastify";
import useDeleteProfileImage from "../../hooks/useDeleteProfileImage";
import useUpdateProfileImage from "../../hooks/useUpdateProfileImage";
import useStore from "../../store/store";

const Avatar = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const { mutate, isPending } = useUpdateProfileImage();
  const { user } = useStore();

  // * HANDLE FILES (IMAGE)
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // * Validate File
    if (!file.type.startsWith("image/")) {
      toast.error("Only image file allowed");
      return;
    }

    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      toast.error(`Image too large. max size ${MAX_SIZE}mb`);
      return;
    }

    const formData = new FormData();
    formData.append("avatar", file);

    const url = URL.createObjectURL(file);
    setPreview(url);

    mutate(formData);
  };

  const { mutate: deleteAvatar } = useDeleteProfileImage();

  const avatarUrl =
    preview ||
    user?.imageUrl ||
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <img
          src={avatarUrl}
          alt="profile"
          className="object-cover w-full h-full border-4 rounded-full shadow-md border-MAIN_PURPLE"
        />
        <label
          htmlFor="profileImage"
          className="absolute p-2 text-white transition rounded-full shadow cursor-pointer bottom-1 right-1 bg-MAIN_PURPLE"
          title="Upload profile picture"
        >
          {isPending ? (
            <span className="text-xs font-bold animate-pulse">⏳</span>
          ) : (
            <span className="text-xs font-bold">📸</span>
          )}
          <input
            type="file"
            id="profileImage"
            className="hidden"
            accept="image/*"
            onChange={handleImageChange}
          />
        </label>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-BLACK dark:text-WHITE">
        {user?.firstName} {user?.lastName}
      </h2>
      <p className="text-sm  text-MEDIUM_GREY dark:text-WHITE">
        {user?.isAdmin ? "Admin" : "User"}
      </p>

      {user?.imageUrl && (
        <button
          onClick={() => deleteAvatar()}
          className="mt-3 text-sm text-RED hover:underline"
        >
          Remove Avatar
        </button>
      )}
    </div>
  );
};

export default Avatar;
