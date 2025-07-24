import { useEffect, useState } from "react";
import Input from "./components/Input";
import EmptyBoard from "./components/EmptyBoard";
import Modal from "./components/Modal";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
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
      <Modal isOpen={modal} onClose={closeModal}>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Harum ea
          expedita dolor iure voluptatum beatae quae illum accusamus quaerat.
          Fuga debitis nam facilis molestiae minus.
        </p>
        <button onClick={closeModal}>Close</button>
      </Modal>
    </main>
  );
}

export default App;
