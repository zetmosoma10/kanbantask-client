import Modal from "../Modals/Modal";
import { SlOptionsVertical } from "react-icons/sl";
import { IoIosCheckbox } from "react-icons/io";
import { ImCheckboxUnchecked } from "react-icons/im";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const ViewTaskModal = ({ isOpen, onClose }: Props) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-h-[450px] overflow-y-auto "
    >
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg text-BLACK dark:text-WHITE">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe ullam
          provident officia?
        </h2>
        <SlOptionsVertical className="text-MEDIUM_GREY cursor-pointer" />
      </div>
      <p className="text-sm font-medium text-MEDIUM_GREY mt-5">
        We know what we're planning to build for version one. Now we need to
        finalise the first pricing model we'll use. Keep iterating the subtasks
        until we have a coherent proposition.
      </p>
      <div className="my-5">
        <p className="text-xs font-bold text-MEDIUM_GREY">Subtasks (2 of 3)</p>
        <div className="mt-4 space-y-3">
          <div className="flex items-center space-x-3 bg-BG_LIGHT dark:bg-BG_DARK px-3 pt-3 pb-4 rounded-[4px]">
            <IoIosCheckbox className="text-MAIN_PURPLE w-5 h-5" />
            <span className="text-xs line-through text-MEDIUM_GREY font-bold">
              Lorem ipsum dolor sit amet.
            </span>
          </div>
          <div className="flex items-center space-x-3 bg-BG_LIGHT dark:bg-BG_DARK px-3 pt-3 pb-4 rounded-[4px]">
            <IoIosCheckbox className="text-MAIN_PURPLE w-5 h-5" />
            <span className="text-xs line-through text-MEDIUM_GREY font-bold">
              Lorem ipsum dolor sit amet.
            </span>
          </div>
          <div className="flex items-center space-x-3 bg-BG_LIGHT dark:bg-BG_DARK px-3 pt-3 pb-4 rounded-[4px]">
            <ImCheckboxUnchecked className="text-BLACK dark:text-WHITE w-4 h-4" />
            <span className="text-xs  text-BLACK dark:text-WHITE font-bold ">
              Lorem ipsum dolor sit amet.
            </span>
          </div>
        </div>
      </div>
      <div>
        <p className="font-bold text-xs text-MEDIUM_GREY">Current Status</p>
        <p className="text-base text-BLACK dark:text-WHITE font-semibold mt-2 border border-MAIN_PURPLE px-3 py-2 rounded-md bg-transparent">
          Doing
        </p>
      </div>
    </Modal>
  );
};

export default ViewTaskModal;
