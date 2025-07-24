import { useEffect, useState } from "react";
import Board from "./components/Board";
import Input from "./components/Input";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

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
      <Input label="First Name" name="name" placeholder="Enter task name" />
    </main>
  );
}

export default App;
