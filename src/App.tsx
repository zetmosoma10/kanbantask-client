import { useEffect, useState } from "react";
import Input from "./components/Input";
import EmptyBoard from "./components/EmptyBoard";
import Modal from "./components/Modals/Modal";
import DeleteBoardModal from "./components/Modals/DeleteBoardModal";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [modal, setModal] = useState(false);

  const openModal = () => {
    setModal(true);
  };

  const closeModal = () => {
    setModal(false);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <main className="bg-BG_LIGHT dark:bg-BG_DARK p-10  min-h-screen space-y-3">
      <button onClick={openModal}>open</button>
      <DeleteBoardModal modal={modal} closeModal={closeModal} />
    </main>
  );
}

export default App;
